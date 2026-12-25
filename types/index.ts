export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  order?: number
  featured?: boolean
  badge?: string
}

export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  slug: string
  sku?: string
  images: string[]
  /** Giá bán (VND). Để `null` sẽ hiển thị "Liên Hệ" */
  price: number | null
  priceLabel?: string
  originalPrice?: number | null
  /** Mức cân hiển thị trên thẻ sản phẩm (VD: "30kg - 300kg", "60 tấn") */
  capacityLabel: string
  /** Nhóm mức cân dùng cho bộ lọc */
  capacityGroup: string
  categorySlug: string
  categoryName: string
  brand: string
  origin?: string
  shortDescription: string
  description: string
  specs: ProductSpec[]
  features: string[]
  isBestSeller: boolean
  isNew?: boolean
  warrantyMonths: number
  inStock: boolean
}

export interface Branch {
  name: string
  address: string
  phone: string
  hours?: string
  mapUrl?: string
}

export interface PolicyItem {
  title: string
  slug: string
  summary: string
}

export interface HeroBanner {
  id: string
  badge?: string
  title: string
  highlight?: string
  subtitle: string
  image: string
  ctaText: string
  ctaLink: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
}

export interface BrandItem {
  name: string
  slug: string
  country: string
  tagline?: string
  logoUrl?: string
}

export interface ServiceCommitment {
  id: string
  title: string
  description: string
  icon: 'bolt' | 'tag' | 'truck' | 'shield'
}

export interface SiteSettings {
  companyName: string
  shortName: string
  slogan: string
  taxCode: string
  licenseNote?: string
  hotline: string
  hotlineSecondary: string
  zaloPhone: string
  email: string
  website: string
  workingHours: string
  address: string
  branches: Branch[]
  banners: HeroBanner[]
  brands: BrandItem[]
  policies: PolicyItem[]
  serviceCommitments: ServiceCommitment[]
  socialLinks: {
    facebook?: string
    youtube?: string
    zalo?: string
  }
}

export interface DataSourceInfo {
  source: 'contentful' | 'fallback'
  message?: string
}
