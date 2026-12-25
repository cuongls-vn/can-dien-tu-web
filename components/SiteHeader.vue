<script setup lang="ts">
import type { Category, Product, SiteSettings } from '~/types'

const props = defineProps<{
  settings: SiteSettings
  categories: Category[]
  products: Product[]
}>()

const route = useRoute()
const router = useRouter()

const searchQuery = ref('')
const isSearchOpen = ref(false)
const isMobileMenuOpen = ref(false)
const isCategoryDropdownOpen = ref(false)
const searchContainerRef = ref<HTMLElement | null>(null)

const searchResults = computed(() => {
  const q = normalizeText(searchQuery.value)
  if (!q) return []
  return props.products
    .filter((p) => {
      const hay = normalizeText(`${p.name} ${p.sku || ''} ${p.brand} ${p.categoryName} ${p.capacityLabel}`)
      return hay.includes(q)
    })
    .slice(0, 6)
})

const handleSearchSubmit = () => {
  const q = searchQuery.value.trim()
  isSearchOpen.value = false
  isMobileMenuOpen.value = false
  router.push(q ? { path: '/san-pham', query: { q } } : { path: '/san-pham' })
}

const selectProduct = (slug: string) => {
  isSearchOpen.value = false
  searchQuery.value = ''
  router.push(`/san-pham/${slug}`)
}

const handleClickOutside = (event: MouseEvent) => {
  if (searchContainerRef.value && !searchContainerRef.value.contains(event.target as Node)) {
    isSearchOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
    isCategoryDropdownOpen.value = false
    isSearchOpen.value = false
  }
)

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

const navItems = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Cửa hàng', to: '/san-pham' },
  { label: 'Dịch vụ sửa cân', to: '/dich-vu' },
  { label: 'Giới thiệu', to: '/gioi-thieu' },
  { label: 'Liên hệ', to: '/lien-he' }
]
</script>

<template>
  <header class="sticky top-0 z-40 bg-white shadow-sm">
    <!-- Top bar: Địa chỉ, giờ làm việc, hotline -->
    <div class="border-b border-brand-900/10 bg-brand-950 text-xs text-slate-200">
      <div class="container-app flex flex-wrap items-center justify-between gap-2 py-2">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span class="flex items-center gap-1.5">
            <AppIcon name="map-pin" class="h-3.5 w-3.5 shrink-0 text-accent-400" />
            <span class="line-clamp-1">{{ settings.address }}</span>
          </span>
          <span class="hidden items-center gap-1.5 md:flex">
            <AppIcon name="clock" class="h-3.5 w-3.5 shrink-0 text-accent-400" />
            <span>{{ settings.workingHours }}</span>
          </span>
        </div>

        <div class="flex items-center gap-4">
          <a
            :href="`mailto:${settings.email}`"
            class="hidden items-center gap-1.5 transition hover:text-white lg:flex"
          >
            <AppIcon name="mail" class="h-3.5 w-3.5 text-accent-400" />
            <span>{{ settings.email }}</span>
          </a>
          <a
            :href="toTelHref(settings.hotline)"
            class="flex items-center gap-1.5 font-semibold text-accent-300 transition hover:text-white"
          >
            <AppIcon name="phone" class="h-3.5 w-3.5" />
            <span>Hotline: {{ settings.hotline }}</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main bar: Logo, Tìm kiếm realtime, Nút gọi nhanh -->
    <div class="container-app flex items-center justify-between gap-4 py-3.5">
      <!-- Logo -->
      <NuxtLink to="/" class="flex shrink-0 items-center gap-3">
        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
          <AppIcon name="scale" class="h-6 w-6" />
        </div>
        <div class="leading-tight">
          <p class="text-base font-extrabold uppercase tracking-tight text-brand-900 sm:text-lg">
            {{ settings.shortName }}
          </p>
          <p class="hidden text-[11px] font-medium text-slate-500 sm:block">
            Thiết bị cân điện tử & giải pháp đo lường
          </p>
        </div>
      </NuxtLink>

      <!-- Ô tìm kiếm sản phẩm realtime (Desktop) -->
      <div ref="searchContainerRef" class="relative hidden max-w-xl flex-1 md:block">
        <form class="relative" @submit.prevent="handleSearchSubmit">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Tìm cân bàn, cân sàn, cân xe tải, mã sản phẩm, thương hiệu..."
            class="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-4 pr-24 text-sm text-slate-800 placeholder-slate-400 transition focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            @focus="isSearchOpen = true"
          />
          <button
            type="submit"
            class="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-lg bg-brand-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-800"
          >
            <AppIcon name="search" class="h-3.5 w-3.5" />
            <span>Tìm</span>
          </button>
        </form>

        <!-- Dropdown kết quả tìm kiếm realtime -->
        <div
          v-if="isSearchOpen && searchQuery.trim().length > 0"
          class="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        >
          <div v-if="searchResults.length > 0" class="divide-y divide-slate-100">
            <button
              v-for="item in searchResults"
              :key="item.id"
              type="button"
              class="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-brand-50/70"
              @click="selectProduct(item.slug)"
            >
              <img
                :src="item.images[0]"
                :alt="item.name"
                class="h-12 w-12 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1"
              />
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-semibold text-slate-800">{{ item.name }}</p>
                <p class="text-xs text-slate-500">{{ item.categoryName }} · {{ item.brand }}</p>
              </div>
              <span class="shrink-0 text-sm font-bold text-accent-600">
                {{ formatPrice(item.price, item.priceLabel) }}
              </span>
            </button>
            <button
              type="button"
              class="flex w-full items-center justify-center gap-1.5 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
              @click="handleSearchSubmit"
            >
              <span>Xem tất cả kết quả cho "{{ searchQuery.trim() }}"</span>
              <AppIcon name="arrow-right" class="h-3.5 w-3.5" />
            </button>
          </div>
          <div v-else class="px-4 py-6 text-center text-sm text-slate-500">
            Không tìm thấy sản phẩm phù hợp với "<strong>{{ searchQuery.trim() }}</strong>".
          </div>
        </div>
      </div>

      <!-- Nút gọi nhanh + nút menu mobile -->
      <div class="flex items-center gap-2.5">
        <a
          :href="toTelHref(settings.hotline)"
          class="hidden items-center gap-2.5 rounded-xl border border-accent-200 bg-accent-50 px-3.5 py-2 transition hover:border-accent-300 hover:bg-accent-100 sm:flex"
        >
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-600 text-white">
            <AppIcon name="phone" class="h-4 w-4" />
          </span>
          <div class="leading-tight">
            <p class="text-[11px] font-medium text-slate-600">Tư vấn & báo giá</p>
            <p class="text-sm font-extrabold text-accent-700">{{ settings.hotline }}</p>
          </div>
        </a>

        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 md:hidden"
          aria-label="Mở menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <AppIcon :name="isMobileMenuOpen ? 'close' : 'menu'" class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- Thanh Menu ngang có dropdown Danh mục sản phẩm (Desktop) -->
    <nav class="hidden border-t border-brand-800/30 bg-brand-700 text-white md:block">
      <div class="container-app flex items-center gap-1">
        <!-- Dropdown Danh mục sản phẩm -->
        <div
          class="relative"
          @mouseenter="isCategoryDropdownOpen = true"
          @mouseleave="isCategoryDropdownOpen = false"
        >
          <button
            type="button"
            class="flex items-center gap-2 bg-brand-800 px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-brand-900"
            @click="isCategoryDropdownOpen = !isCategoryDropdownOpen"
          >
            <AppIcon name="menu" class="h-4 w-4" />
            <span>Danh mục sản phẩm</span>
            <AppIcon
              name="chevron-down"
              class="h-4 w-4 transition-transform"
              :class="{ 'rotate-180': isCategoryDropdownOpen }"
            />
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="translate-y-1 opacity-0"
            enter-to-class="translate-y-0 opacity-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="translate-y-0 opacity-100"
            leave-to-class="translate-y-1 opacity-0"
          >
            <div
              v-if="isCategoryDropdownOpen"
              class="absolute left-0 top-full z-50 w-72 overflow-hidden rounded-b-xl border border-slate-200 bg-white py-1.5 text-slate-800 shadow-xl"
            >
              <NuxtLink
                v-for="cat in categories"
                :key="cat.id"
                :to="`/danh-muc/${cat.slug}`"
                class="flex items-center justify-between px-4 py-2.5 text-sm font-medium transition hover:bg-brand-50 hover:text-brand-800"
              >
                <span class="flex items-center gap-2.5">
                  <img
                    :src="cat.image"
                    :alt="cat.name"
                    class="h-7 w-7 rounded border border-slate-100 bg-slate-50 object-contain p-0.5"
                  />
                  <span>{{ cat.name }}</span>
                </span>
                <AppIcon name="chevron-right" class="h-4 w-4 text-slate-400" />
              </NuxtLink>
              <div class="mt-1 border-t border-slate-100 px-4 pt-2 pb-1">
                <NuxtLink
                  to="/san-pham"
                  class="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-accent-600"
                >
                  <span>Xem tất cả sản phẩm</span>
                  <AppIcon name="arrow-right" class="h-3.5 w-3.5" />
                </NuxtLink>
              </div>
            </div>
          </Transition>
        </div>

        <!-- Menu links -->
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="px-4 py-3 text-sm font-semibold text-white/95 transition hover:bg-brand-600 hover:text-white"
          active-class="bg-brand-600/80 text-white"
        >
          {{ item.label }}
        </NuxtLink>

        <NuxtLink
          to="/lien-he"
          class="ml-auto flex items-center gap-1.5 rounded-lg bg-accent-600 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-accent-700"
        >
          <AppIcon name="message" class="h-3.5 w-3.5" />
          <span>Nhận báo giá</span>
        </NuxtLink>
      </div>
    </nav>

    <!-- Mobile Search + Drawer -->
    <div v-if="isMobileMenuOpen" class="border-t border-slate-200 bg-white md:hidden">
      <div class="container-app space-y-4 py-4">
        <!-- Mobile search -->
        <form class="relative" @submit.prevent="handleSearchSubmit">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Tìm sản phẩm cân điện tử..."
            class="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-4 pr-20 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            class="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-brand-700 px-3 py-1.5 text-xs font-semibold text-white"
          >
            Tìm
          </button>
        </form>

        <!-- Nav links -->
        <div class="space-y-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-brand-50 hover:text-brand-800"
            active-class="bg-brand-50 text-brand-800"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <!-- Mobile categories -->
        <div class="border-t border-slate-100 pt-3">
          <p class="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Danh mục sản phẩm
          </p>
          <div class="grid grid-cols-1 gap-1 sm:grid-cols-2">
            <NuxtLink
              v-for="cat in categories"
              :key="cat.id"
              :to="`/danh-muc/${cat.slug}`"
              class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand-700"
            >
              <AppIcon name="chevron-right" class="h-3.5 w-3.5 text-brand-600" />
              <span>{{ cat.name }}</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Quick call CTA -->
        <a :href="toTelHref(settings.hotline)" class="btn-accent w-full">
          <AppIcon name="phone" class="h-4 w-4" />
          <span>Gọi tư vấn: {{ settings.hotline }}</span>
        </a>
      </div>
    </div>
  </header>
</template>
