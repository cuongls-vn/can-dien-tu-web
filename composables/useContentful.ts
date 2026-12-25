import { createClient, type ContentfulClientApi } from 'contentful'
import {
  fallbackCategories,
  fallbackProducts,
  fallbackSiteSettings
} from '~/data/fallbackData'
import type { Category, Product, ProductSpec, SiteSettings } from '~/types'

/**
 * Composable lấy dữ liệu từ Contentful CMS cho 3 Content Model:
 * 1. `category`     (Danh mục sản phẩm)
 * 2. `product`      (Sản phẩm)
 * 3. `siteSettings` (Cấu hình chung, hotline, banner, chi nhánh, chính sách)
 *
 * Cơ chế an toàn:
 * - Nếu chưa khai báo `CONTENTFUL_SPACE_ID` hoặc `CONTENTFUL_ACCESS_TOKEN` trong `.env`,
 *   hoặc khi gọi API lỗi / không có dữ liệu, website sẽ tự động sử dụng `data/fallbackData.ts`
 *   mà KHÔNG báo lỗi hay crash trang.
 */

let cachedClient: ContentfulClientApi<undefined> | null = null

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
  return {
    id: entry?.sys?.id || f.slug || Math.random().toString(36).slice(2),
    name: String(f.name || 'Danh mục cân điện tử'),
    slug: String(f.slug || entry?.sys?.id || ''),
    description: String(f.description || ''),
    image: getAssetUrl(f.image, '/images/cat-can-ban.jpg'),
    order: typeof f.order === 'number' ? f.order : 99,
    featured: Boolean(f.featured ?? true),
    badge: f.badge ? String(f.badge) : undefined
  }
}

const mapProduct = (entry: any): Product => {
  const f = entry?.fields || {}
  const categoryEntry = f.category
  const categorySlug =
    typeof f.categorySlug === 'string'
      ? f.categorySlug
      : categoryEntry?.fields?.slug || 'can-ban-dien-tu'
  const categoryName =
    typeof f.categoryName === 'string'
      ? f.categoryName
      : categoryEntry?.fields?.name || 'Cân điện tử'

  const numericPrice =
    typeof f.price === 'number'
      ? f.price
      : typeof f.price === 'string' && /^\d+$/.test(f.price.trim())
        ? Number(f.price.trim())
        : null

  return {
    id: entry?.sys?.id || f.slug || Math.random().toString(36).slice(2),
    name: String(f.name || 'Sản phẩm cân điện tử'),
    slug: String(f.slug || entry?.sys?.id || ''),
    sku: f.sku ? String(f.sku) : undefined,
    images: getAssetUrls(f.images || f.image, ['/images/cat-can-ban.jpg']),
    price: numericPrice,
    priceLabel: f.priceLabel ? String(f.priceLabel) : numericPrice ? undefined : 'Liên Hệ',
    originalPrice: typeof f.originalPrice === 'number' ? f.originalPrice : null,
    capacityLabel: String(f.capacityLabel || f.capacity || 'Liên hệ tư vấn'),
    capacityGroup: String(f.capacityGroup || '30kg - 150kg'),
    categorySlug: String(categorySlug),
    categoryName: String(categoryName),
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

const mapSiteSettings = (entry: any): SiteSettings => {
  const f = entry?.fields || {}
  return {
    ...fallbackSiteSettings,
    companyName: String(f.companyName || fallbackSiteSettings.companyName),
    shortName: String(f.shortName || fallbackSiteSettings.shortName),
    slogan: String(f.slogan || fallbackSiteSettings.slogan),
    taxCode: String(f.taxCode || fallbackSiteSettings.taxCode),
    hotline: String(f.hotline || fallbackSiteSettings.hotline),
    hotlineSecondary: String(f.hotlineSecondary || fallbackSiteSettings.hotlineSecondary),
    zaloPhone: String(f.zaloPhone || fallbackSiteSettings.zaloPhone),
    email: String(f.email || fallbackSiteSettings.email),
    website: String(f.website || fallbackSiteSettings.website),
    workingHours: String(f.workingHours || fallbackSiteSettings.workingHours),
    address: String(f.address || fallbackSiteSettings.address),
    branches: Array.isArray(f.branches) && f.branches.length ? f.branches : fallbackSiteSettings.branches,
    banners: Array.isArray(f.banners) && f.banners.length ? f.banners : fallbackSiteSettings.banners,
    brands: Array.isArray(f.brands) && f.brands.length ? f.brands : fallbackSiteSettings.brands,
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
    if (!cachedClient) {
      cachedClient = createClient({
        space,
        accessToken,
        environment
      })
    }
    return cachedClient
  }

  const fetchSiteSettings = async (): Promise<SiteSettings> => {
    const client = getClient()
    if (!client) return fallbackSiteSettings
    try {
      const res = await client.getEntries({
        content_type: 'siteSettings',
        limit: 1
      })
      if (res.items.length > 0) {
        return mapSiteSettings(res.items[0])
      }
      return fallbackSiteSettings
    } catch {
      return fallbackSiteSettings
    }
  }

  const fetchCategories = async (): Promise<Category[]> => {
    const client = getClient()
    if (!client) return [...fallbackCategories].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    try {
      const res = await client.getEntries({
        content_type: 'category',
        limit: 100
      })
      if (res.items.length > 0) {
        return res.items.map(mapCategory).sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
      }
      return [...fallbackCategories].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    } catch {
      return [...fallbackCategories].sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    }
  }

  const fetchProducts = async (): Promise<Product[]> => {
    const client = getClient()
    if (!client) return fallbackProducts
    try {
      const res = await client.getEntries({
        content_type: 'product',
        include: 2,
        limit: 200
      })
      if (res.items.length > 0) {
        return res.items.map(mapProduct)
      }
      return fallbackProducts
    } catch {
      return fallbackProducts
    }
  }

  const fetchProductBySlug = async (slug: string): Promise<Product | null> => {
    const all = await fetchProducts()
    return all.find(p => p.slug === slug) || null
  }

  const fetchCategoryBySlug = async (slug: string): Promise<Category | null> => {
    const all = await fetchCategories()
    return all.find(c => c.slug === slug) || null
  }

  return {
    isConfigured,
    dataSource: isConfigured ? ('contentful' as const) : ('fallback' as const),
    fetchSiteSettings,
    fetchCategories,
    fetchProducts,
    fetchProductBySlug,
    fetchCategoryBySlug
  }
}

/**
 * Composable tiện lợi tải toàn bộ dữ liệu storefront (dùng chung cho Layout & Pages).
 */
export const useStoreData = () => {
  const { fetchSiteSettings, fetchCategories, fetchProducts, dataSource } = useContentful()

  const settingsData = useAsyncData<SiteSettings>('site-settings', () => fetchSiteSettings(), {
    default: () => fallbackSiteSettings
  })

  const categoriesData = useAsyncData<Category[]>('categories', () => fetchCategories(), {
    default: () => fallbackCategories
  })

  const productsData = useAsyncData<Product[]>('products', () => fetchProducts(), {
    default: () => fallbackProducts
  })

  return {
    dataSource,
    settings: settingsData.data,
    categories: categoriesData.data,
    products: productsData.data,
    pending: computed(
      () => settingsData.pending.value || categoriesData.pending.value || productsData.pending.value
    )
  }
}
