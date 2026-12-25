import { fallbackCategories, fallbackProducts } from './data/fallbackData'

const staticProductRoutes = fallbackProducts.map(p => `/san-pham/${p.slug}`)
const staticCategoryRoutes = fallbackCategories.map(c => `/danh-muc/${c.slug}`)

export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: true },

  // Giữ cấu trúc thư mục gọn gàng ở root (app.vue, pages/, components/, composables/, types/, data/)
  srcDir: '.',

  modules: ['@nuxtjs/tailwindcss'],

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
    viewer: false
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      contentfulSpaceId: process.env.CONTENTFUL_SPACE_ID || '',
      contentfulAccessToken: process.env.CONTENTFUL_ACCESS_TOKEN || '',
      contentfulEnvironment: process.env.CONTENTFUL_ENVIRONMENT || 'master'
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'vi' },
      title: 'Cân Điện Tử Việt Phát — Giải Pháp Cân Công Nghiệp & Thương Mại Chính Hãng',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Chuyên cung cấp cân bàn điện tử, cân sàn, cân xe tải, cân treo, cân tính tiền, cân phân tích chính hãng. Bảo hành >12 tháng, giao hàng 24/7, dịch vụ sửa chữa và kiểm định tận nơi.'
        },
        { name: 'theme-color', content: '#0b4f8c' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  },

  // Cấu hình build tĩnh (SSG) tương thích hoàn toàn với Firebase Hosting gói miễn phí
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      failOnError: false,
      routes: [
        '/',
        '/san-pham',
        '/dich-vu',
        '/gioi-thieu',
        '/lien-he',
        ...staticCategoryRoutes,
        ...staticProductRoutes
      ]
    }
  },

  typescript: {
    strict: true,
    typeCheck: false
  }
})
