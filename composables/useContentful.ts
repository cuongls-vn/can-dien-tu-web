import { createClient, type ContentfulClientApi } from 'contentful'
import {
  CAPACITY_GROUPS,
  fallbackCategories,
  fallbackProducts,
  fallbackSiteSettings
} from '~/data/fallbackData'
import type { BrandItem, Category, HeroBanner, Product, ProductSpec, SiteSettings } from '~/types'

/**
 * Composable gọi trực tiếp Contentful Delivery API từ phía Client (Browser)
 * cho 3 Content Model:
 * 1. `category`     (title/name, slug, image, order, description?)
 * 2. `product`      (name, slug, sku, images, price, originalPrice, capacityGroup, category, brand, ...)
 * 3. `siteSettings` (companyName, logo, heroBanners/banners, hotline, zalo/zaloPhone, addresses/address, brandLogos/brands, ...)
 *
 * Cơ chế hoạt động:
 * - Khi mở website, gọi thẳng API Contentful để luôn lấy dữ liệu mới nhất sau khi Publish
 *   mà KHÔNG cần build lại (`npm run generate`) hay deploy lại Firebase Hosting.
 * - Lưu cache trong phiên bằng `useState` để chuyển trang tức thì, không gọi trùng API.
 * - Chỉ fallback sang `data/fallbackData.ts` khi thiếu key `.env`, API lỗi mạng,
 *   hoặc riêng content model đó chưa có entry Published nào trên Contentful.
 */

let cachedClient: ContentfulClientApi<undefined> | null = null
let cachedClientKey = ''
let inflightLoadPromise: Promise<void> | null = null

const getAssetUrl = (asset: unknown, fallback = '/images/cat-can-ban.jpg'): string => {
  if (typeof asset === 'string' && asset.trim()) {
    return asset.startsWith('//') ? `https:${asset}` : asset
  }
  const maybeFile = (asset as { fields?: { file?: { url?: string } } })?.fields?.file?.url
  if (typeof maybeFile === 'string' && maybeFile.trim()) {
    return maybeFile.startsWith('//') ? `https:${maybeFile}` : maybeFile
  }
  return fallback
}

const getAssetUrls = (assets: unknown, fallback: string[]): string[] => {
  if (Array.isArray(assets) && assets.length > 0) {
    const urls = assets
      .map(item => getAssetUrl(item, ''))
      .filter((url): url is string => Boolean(url))
    if (urls.length > 0) return urls
  }
  if (assets && !Array.isArray(assets)) {
    const single = getAssetUrl(assets, '')
    if (single) return [single]
  }
  return fallback
}

const normalizeCategorySlug = (raw: unknown): string => {
  return String(raw || '')
    .trim()
    .replace(/^\/+/, '')
    .replace(/^danh-muc\/+/i, '')
    .replace(/\/+$/, '')
}

const normalizeProductSlug = (raw: unknown): string => {
  return String(raw || '')
    .trim()
    .replace(/^\/+/, '')
    .replace(/^san-pham\/+/i, '')
    .replace(/\/+$/, '')
}

const inferCapacityGroup = (raw: string): string => {
  const trimmed = raw.trim()
  if ((CAPACITY_GROUPS as readonly string[]).includes(trimmed)) {
    return trimmed
  }

  const lower = trimmed.toLowerCase()
  if (lower.includes('xe tải') || lower.includes('ô tô')) return 'Trên 5 tấn'

  const tonMatches = [...lower.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:tấn|tan|t\b)/g)]
  if (tonMatches.length > 0) {
    const maxTon = Math.max(...tonMatches.map(m => Number(m[1].replace(',', '.'))))
    if (maxTon > 5) return 'Trên 5 tấn'
    return '500kg - 5 tấn'
  }

  const kgMatches = [...lower.matchAll(/(\d+(?:[.,]\d+)?)\s*kg/g)]
  if (kgMatches.length > 0) {
    const maxKg = Math.max(...kgMatches.map(m => Number(m[1].replace(',', '.'))))
    if (maxKg <= 30) return 'Dưới 30kg'
    if (maxKg <= 150) return '30kg - 150kg'
    if (maxKg <= 500) return '150kg - 500kg'
    if (maxKg <= 5000) return '500kg - 5 tấn'
    return 'Trên 5 tấn'
  }

  if (/\d+(?:[.,]\d+)?\s*(?:mg|g\b)/i.test(lower)) {
    return 'Dưới 30kg'
  }

  return trimmed || '30kg - 150kg'
}

const parseSpecs = (raw: unknown): ProductSpec[] => {
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (item && typeof item === 'object' && 'label' in item && 'value' in item) {
          return { label: String(item.label), value: String(item.value) }
        }
        if (typeof item === 'string' && item.includes(':')) {
          const [label, ...rest] = item.split(':')
          return { label: label.trim(), value: rest.join(':').trim() }
        }
        return null
      })
      .filter((x): x is ProductSpec => x !== null)
  }
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parseSpecs(parsed)
    } catch {
      return raw
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [label, ...rest] = line.split(':')
          return rest.length
            ? { label: label.trim(), value: rest.join(':').trim() }
            : { label: 'Thông số', value: line }
        })
    }
  }
  return []
}

const mapCategory = (entry: any): Category => {
  const f = entry?.fields || {}
  const slug = normalizeCategorySlug(f.slug || entry?.sys?.id || '')
  const fallbackMatch = fallbackCategories.find(c => c.slug === slug)

  return {
    id: entry?.sys?.id || slug || Math.random().toString(36).slice(2),
    name: String(f.name || f.title || fallbackMatch?.name || 'Danh mục cân điện tử'),
    slug,
    description: String(f.description || fallbackMatch?.description || ''),
    image: getAssetUrl(f.image, fallbackMatch?.image || '/images/cat-can-ban.jpg'),
    order: typeof f.order === 'number' ? f.order : (fallbackMatch?.order ?? 99),
    featured: typeof f.featured === 'boolean' ? f.featured : (fallbackMatch?.featured ?? true),
    badge: f.badge ? String(f.badge) : fallbackMatch?.badge
  }
}

const mapProduct = (entry: any): Product => {
  const f = entry?.fields || {}
  const categoryEntry = f.category
  const categorySlug = normalizeCategorySlug(
    typeof f.categorySlug === 'string'
      ? f.categorySlug
      : categoryEntry?.fields?.slug || 'can-ban-dien-tu'
  )
  const categoryName = String(
    typeof f.categoryName === 'string' && f.categoryName.trim()
      ? f.categoryName
      : categoryEntry?.fields?.name || categoryEntry?.fields?.title || 'Cân điện tử'
  )

  const numericPrice =
    typeof f.price === 'number' && !Number.isNaN(f.price)
      ? f.price
      : typeof f.price === 'string' && /^\d+$/.test(f.price.trim())
        ? Number(f.price.trim())
        : null

  const numericOriginalPrice =
    typeof f.originalPrice === 'number' && !Number.isNaN(f.originalPrice)
      ? f.originalPrice
      : typeof f.originalPrice === 'string' && /^\d+$/.test(f.originalPrice.trim())
        ? Number(f.originalPrice.trim())
        : null

  const rawCapacity = String(f.capacityLabel || f.capacity || f.capacityGroup || '').trim()

  return {
    id: entry?.sys?.id || f.slug || Math.random().toString(36).slice(2),
    name: String(f.name || f.title || 'Sản phẩm cân điện tử'),
    slug: normalizeProductSlug(f.slug || entry?.sys?.id || ''),
    sku: f.sku ? String(f.sku) : undefined,
    images: getAssetUrls(f.images || f.image, ['/images/cat-can-ban.jpg']),
    price: numericPrice,
    priceLabel: f.priceLabel ? String(f.priceLabel) : numericPrice ? undefined : 'Liên Hệ',
    originalPrice: numericOriginalPrice,
    capacityLabel: rawCapacity || 'Liên hệ tư vấn',
    capacityGroup: inferCapacityGroup(String(f.capacityGroup || rawCapacity)),
    categorySlug,
    categoryName,
    brand: String(f.brand || 'Chính hãng'),
    origin: f.origin ? String(f.origin) : undefined,
    shortDescription: String(f.shortDescription || f.description || ''),
    description: String(f.description || f.shortDescription || ''),
    specs: parseSpecs(f.specs),
    features: Array.isArray(f.features) ? f.features.map(String) : [],
    isBestSeller: Boolean(f.isBestSeller),
    isNew: Boolean(f.isNew),
    warrantyMonths: typeof f.warrantyMonths === 'number' ? f.warrantyMonths : 12,
    inStock: f.inStock !== false
  }
}

const mapBanners = (raw: unknown): HeroBanner[] => {
  if (!Array.isArray(raw) || raw.length === 0) return fallbackSiteSettings.banners
  const mapped = raw
    .map((item, idx): HeroBanner | null => {
      if (!item || typeof item !== 'object') return null
      if ('title' in item && 'ctaLink' in item) {
        const b = item as HeroBanner
        return {
          ...b,
          id: b.id || `banner-${idx + 1}`,
          image: getAssetUrl(b.image, fallbackSiteSettings.banners[0]?.image || '/images/cat-can-xe-tai.jpg')
        }
      }
      const url = getAssetUrl(item, '')
      if (!url) return null
      const base = fallbackSiteSettings.banners[idx] || fallbackSiteSettings.banners[0]
      const assetFields = (item as { fields?: { title?: string; description?: string } }).fields
      return {
        ...base,
        id: `cf-banner-${idx + 1}`,
        title: assetFields?.title || base.title,
        subtitle: assetFields?.description || base.subtitle,
        image: url
      }
    })
    .filter((b): b is HeroBanner => b !== null)

  return mapped.length > 0 ? mapped : fallbackSiteSettings.banners
}

const mapBrands = (raw: unknown): BrandItem[] => {
  if (!Array.isArray(raw) || raw.length === 0) return fallbackSiteSettings.brands
  const mapped = raw
    .map((item): BrandItem | null => {
      if (!item || typeof item !== 'object') return null
      if ('name' in item && 'slug' in item) return item as BrandItem
      const url = getAssetUrl(item, '')
      if (!url) return null
      const title = String((item as { fields?: { title?: string } }).fields?.title || 'Brand').trim()
      return {
        name: title,
        slug: title.toUpperCase(),
        country: '',
        logoUrl: url
      }
    })
    .filter((b): b is BrandItem => b !== null)

  return mapped.length > 0 ? mapped : fallbackSiteSettings.brands
}

const mapSiteSettings = (entry: any): SiteSettings => {
  const f = entry?.fields || {}
  const addressFromText =
    typeof f.addresses === 'string' && f.addresses.trim()
      ? f.addresses.split('\n').map(l => l.trim()).filter(Boolean)[0]
      : ''

  return {
    ...fallbackSiteSettings,
    companyName: String(f.companyName || fallbackSiteSettings.companyName),
    shortName: String(f.shortName || f.companyName || fallbackSiteSettings.shortName),
    slogan: String(f.slogan || fallbackSiteSettings.slogan),
    taxCode: String(f.taxCode || fallbackSiteSettings.taxCode),
    hotline: String(f.hotline || fallbackSiteSettings.hotline),
    hotlineSecondary: String(f.hotlineSecondary || fallbackSiteSettings.hotlineSecondary),
    zaloPhone: String(f.zaloPhone || f.zalo || fallbackSiteSettings.zaloPhone),
    email: String(f.email || fallbackSiteSettings.email),
    website: String(f.website || fallbackSiteSettings.website),
    workingHours: String(f.workingHours || fallbackSiteSettings.workingHours),
    address: String(f.address || addressFromText || fallbackSiteSettings.address),
    branches: Array.isArray(f.branches) && f.branches.length ? f.branches : fallbackSiteSettings.branches,
    banners: mapBanners(f.banners || f.heroBanners),
    brands: mapBrands(f.brands || f.brandLogos),
    policies: Array.isArray(f.policies) && f.policies.length ? f.policies : fallbackSiteSettings.policies,
    serviceCommitments:
      Array.isArray(f.serviceCommitments) && f.serviceCommitments.length
        ? f.serviceCommitments
        : fallbackSiteSettings.serviceCommitments
  }
}

export const useContentful = () => {
  const config = useRuntimeConfig()
  const space = String(config.public.contentfulSpaceId || '').trim()
  const accessToken = String(config.public.contentfulAccessToken || '').trim()
  const environment = String(config.public.contentfulEnvironment || 'master').trim()

  const isConfigured = Boolean(space && accessToken)

  const getClient = (): ContentfulClientApi<undefined> | null => {
    if (!isConfigured) return null
    const key = `${space}:${environment}:${accessToken}`
    if (!cachedClient || cachedClientKey !== key) {
      cachedClient = createClient({
        space,
        accessToken,
        environment
      })
      cachedClientKey = key
    }
    return cachedClient
  }

  const fetchSiteSettings = async (): Promise<{ data: SiteSettings; ok: boolean }> => {
    const client = getClient()
    if (!client) return { data: fallbackSiteSettings, ok: false }
    try {
      const res = await client.getEntries({
        content_type: 'siteSettings',
        include: 2,
        limit: 1
      })
      if (res.items.length > 0) {
        return { data: mapSiteSettings(res.items[0]), ok: true }
      }
      return { data: fallbackSiteSettings, ok: false }
    } catch (err) {
      console.warn('[Contentful] Lỗi khi tải siteSettings, dùng fallback:', err)
      return { data: fallbackSiteSettings, ok: false }
    }
  }

  const fetchCategories = async (): Promise<{ data: Category[]; ok: boolean }> => {
    const client = getClient()
    const sortedFallback = [...fallbackCategories].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    if (!client) return { data: sortedFallback, ok: false }
    try {
      const res = await client.getEntries({
        content_type: 'category',
        include: 1,
        limit: 100
      })
      if (res.items.length > 0) {
        return {
          data: res.items.map(mapCategory).sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
          ok: true
        }
      }
      return { data: sortedFallback, ok: false }
    } catch (err) {
      console.warn('[Contentful] Lỗi khi tải category, dùng fallback:', err)
      return { data: sortedFallback, ok: false }
    }
  }

  const fetchProducts = async (): Promise<{ data: Product[]; ok: boolean }> => {
    const client = getClient()
    if (!client) return { data: fallbackProducts, ok: false }
    try {
      const res = await client.getEntries({
        content_type: 'product',
        include: 2,
        limit: 200
      })
      if (res.items.length > 0) {
        return { data: res.items.map(mapProduct), ok: true }
      }
      return { data: fallbackProducts, ok: false }
    } catch (err) {
      console.warn('[Contentful] Lỗi khi tải product, dùng fallback:', err)
      return { data: fallbackProducts, ok: false }
    }
  }

  return {
    isConfigured,
    fetchSiteSettings,
    fetchCategories,
    fetchProducts
  }
}

/**
 * Composable quản lý dữ liệu toàn site ở phía Client:
 * - Tự động gọi Contentful API 1 lần khi mở website (có dedupe tránh gọi trùng).
 * - Lưu cache trong phiên truy cập bằng `useState` để chuyển trang cực nhanh.
 * - Trả về `pending` để hiển thị skeleton nhẹ nhàng khi tải lần đầu (không nháy dữ liệu fallback giả).
 */
export const useStoreData = () => {
  const { isConfigured, fetchSiteSettings, fetchCategories, fetchProducts } = useContentful()

  const settings = useState<SiteSettings>('cf-settings', () => fallbackSiteSettings)
  const categories = useState<Category[]>('cf-categories', () =>
    isConfigured ? [] : [...fallbackCategories].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
  )
  const products = useState<Product[]>('cf-products', () =>
    isConfigured ? [] : fallbackProducts
  )
  const loaded = useState<boolean>('cf-loaded', () => !isConfigured)
  const loading = useState<boolean>('cf-loading', () => isConfigured)
  const dataSource = useState<'contentful' | 'fallback'>('cf-source', () =>
    isConfigured ? 'contentful' : 'fallback'
  )

  const loadAll = async (force = false): Promise<void> => {
    if (!isConfigured) {
      settings.value = fallbackSiteSettings
      categories.value = [...fallbackCategories].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
      products.value = fallbackProducts
      dataSource.value = 'fallback'
      loading.value = false
      loaded.value = true
      return
    }

    if (loaded.value && !force) return
    if (inflightLoadPromise && !force) return inflightLoadPromise

    loading.value = true
    inflightLoadPromise = (async () => {
      try {
        const [settingsRes, categoriesRes, productsRes] = await Promise.all([
          fetchSiteSettings(),
          fetchCategories(),
          fetchProducts()
        ])
        settings.value = settingsRes.data
        categories.value = categoriesRes.data
        products.value = productsRes.data
        dataSource.value =
          categoriesRes.ok || productsRes.ok || settingsRes.ok ? 'contentful' : 'fallback'
      } finally {
        loaded.value = true
        loading.value = false
        inflightLoadPromise = null
      }
    })()

    return inflightLoadPromise
  }

  // Tự động kích hoạt gọi API ngay ở phía client (chỉ chạy 1 lần nhờ cache & inflight promise)
  if (import.meta.client && !loaded.value) {
    void loadAll()
  }

  return {
    isConfigured,
    dataSource,
    settings,
    categories,
    products,
    loaded,
    pending: computed(() => loading.value && !loaded.value),
    refresh: () => loadAll(true)
  }
}
