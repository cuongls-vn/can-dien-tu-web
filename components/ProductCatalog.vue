<script setup lang="ts">
import { CAPACITY_GROUPS } from '~/data/fallbackData'
import type { Category, Product } from '~/types'

const props = defineProps<{
  products: Product[]
  categories: Category[]
  initialCategorySlug?: string
  pageTitle?: string
  pageDescription?: string
  loading?: boolean
}>()

const route = useRoute()
const router = useRouter()

const searchQuery = ref(String(route.query.q || ''))
const selectedCategory = ref(props.initialCategorySlug || String(route.query.category || ''))
const selectedBrand = ref(String(route.query.brand || ''))
const selectedCapacity = ref(String(route.query.capacity || ''))
const sortBy = ref<'default' | 'price-asc' | 'price-desc' | 'name'>('default')
const showMobileFilter = ref(false)

watch(
  () => props.initialCategorySlug,
  (val) => {
    if (val !== undefined) selectedCategory.value = val
  }
)

watch(
  () => route.query,
  (q) => {
    if (typeof q.q === 'string') searchQuery.value = q.q
    if (typeof q.brand === 'string') selectedBrand.value = q.brand
    if (typeof q.capacity === 'string') selectedCapacity.value = q.capacity
    if (!props.initialCategorySlug && typeof q.category === 'string') {
      selectedCategory.value = q.category
    }
  }
)

const availableBrands = computed(() => {
  const set = new Set<string>()
  props.products.forEach(p => set.add(p.brand))
  return Array.from(set).sort()
})

const filteredProducts = computed(() => {
  const q = normalizeText(searchQuery.value)
  let list = props.products.filter((p) => {
    if (selectedCategory.value && p.categorySlug !== selectedCategory.value) return false
    if (selectedBrand.value && p.brand.toLowerCase() !== selectedBrand.value.toLowerCase()) return false
    if (selectedCapacity.value && p.capacityGroup !== selectedCapacity.value) return false
    if (q) {
      const hay = normalizeText(`${p.name} ${p.sku || ''} ${p.brand} ${p.categoryName} ${p.capacityLabel} ${p.shortDescription}`)
      if (!hay.includes(q)) return false
    }
    return true
  })

  if (sortBy.value === 'price-asc') {
    list = [...list].sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER))
  } else if (sortBy.value === 'price-desc') {
    list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
  } else if (sortBy.value === 'name') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'))
  }

  return list
})

const hasActiveFilter = computed(() =>
  Boolean(
    searchQuery.value.trim() ||
    selectedBrand.value ||
    selectedCapacity.value ||
    (!props.initialCategorySlug && selectedCategory.value)
  )
)

const resetFilters = () => {
  searchQuery.value = ''
  selectedBrand.value = ''
  selectedCapacity.value = ''
  sortBy.value = 'default'
  if (!props.initialCategorySlug) {
    selectedCategory.value = ''
    router.replace({ path: route.path })
  }
}

const activeCategoryName = computed(() => {
  if (!selectedCategory.value) return 'Tất cả sản phẩm'
  return props.categories.find(c => c.slug === selectedCategory.value)?.name || 'Danh mục sản phẩm'
})
</script>

<template>
  <div class="container-app py-8 sm:py-10">
    <!-- Breadcrumb -->
    <nav class="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
      <NuxtLink to="/" class="hover:text-brand-700">Trang chủ</NuxtLink>
      <AppIcon name="chevron-right" class="h-3.5 w-3.5" />
      <NuxtLink to="/san-pham" class="hover:text-brand-700">Cửa hàng</NuxtLink>
      <template v-if="initialCategorySlug">
        <AppIcon name="chevron-right" class="h-3.5 w-3.5" />
        <span class="font-semibold text-brand-800">{{ activeCategoryName }}</span>
      </template>
    </nav>

    <!-- Header -->
    <div class="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-extrabold uppercase tracking-tight text-brand-900 sm:text-3xl">
        {{ pageTitle || activeCategoryName }}
      </h1>
      <p v-if="pageDescription" class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
        {{ pageDescription }}
      </p>
      <p v-else class="mt-2 text-sm text-slate-600">
        Chọn lọc theo danh mục, mức cân và thương hiệu để tìm mẫu cân phù hợp nhất với nhu cầu sử dụng.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-4">
      <!-- Nút mở bộ lọc trên mobile -->
      <div class="flex items-center justify-between lg:hidden">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
          @click="showMobileFilter = !showMobileFilter"
        >
          <AppIcon name="filter" class="h-4 w-4 text-brand-700" />
          <span>{{ showMobileFilter ? 'Ẩn bộ lọc' : 'Bộ lọc sản phẩm' }}</span>
        </button>
        <span class="text-xs font-medium text-slate-500">
          {{ filteredProducts.length }} sản phẩm
        </span>
      </div>

      <!-- Sidebar Bộ lọc -->
      <aside
        class="space-y-5 lg:block"
        :class="showMobileFilter ? 'block' : 'hidden'"
      >
        <div class="card-surface space-y-5 p-5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 class="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-brand-900">
              <AppIcon name="filter" class="h-4 w-4 text-brand-700" />
              <span>Bộ lọc tìm kiếm</span>
            </h2>
            <button
              v-if="hasActiveFilter"
              type="button"
              class="text-xs font-semibold text-accent-600 hover:underline"
              @click="resetFilters"
            >
              Xóa lọc
            </button>
          </div>

          <!-- Tìm kiếm -->
          <div>
            <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
              Từ khóa
            </label>
            <div class="relative">
              <input
                v-model="searchQuery"
                type="search"
                placeholder="Tên cân, mã hàng..."
                class="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-3 pr-8 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
              />
              <AppIcon name="search" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <!-- Danh mục -->
          <div>
            <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">Danh mục</p>
            <div class="space-y-1">
              <NuxtLink
                to="/san-pham"
                class="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition"
                :class="!selectedCategory ? 'bg-brand-700 font-semibold text-white' : 'text-slate-700 hover:bg-brand-50 hover:text-brand-800'"
                @click="!initialCategorySlug && (selectedCategory = '')"
              >
                <span>Tất cả sản phẩm</span>
                <span class="text-xs opacity-80">{{ products.length }}</span>
              </NuxtLink>
              <NuxtLink
                v-for="cat in categories"
                :key="cat.id"
                :to="`/danh-muc/${cat.slug}`"
                class="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition"
                :class="selectedCategory === cat.slug ? 'bg-brand-700 font-semibold text-white' : 'text-slate-700 hover:bg-brand-50 hover:text-brand-800'"
              >
                <span class="truncate">{{ cat.name }}</span>
                <span class="text-xs opacity-80">
                  {{ products.filter(p => p.categorySlug === cat.slug).length }}
                </span>
              </NuxtLink>
            </div>
          </div>

          <!-- Mức cân -->
          <div>
            <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">Mức cân</p>
            <div class="space-y-1.5">
              <label class="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                <input v-model="selectedCapacity" type="radio" value="" class="accent-brand-700" />
                <span>Tất cả mức cân</span>
              </label>
              <label
                v-for="group in CAPACITY_GROUPS"
                :key="group"
                class="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
              >
                <input v-model="selectedCapacity" type="radio" :value="group" class="accent-brand-700" />
                <span>{{ group }}</span>
              </label>
            </div>
          </div>

          <!-- Thương hiệu -->
          <div>
            <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
              Thương hiệu
            </label>
            <select
              v-model="selectedBrand"
              class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
            >
              <option value="">Tất cả thương hiệu</option>
              <option v-for="brand in availableBrands" :key="brand" :value="brand">
                {{ brand }}
              </option>
            </select>
          </div>
        </div>
      </aside>

      <!-- Danh sách sản phẩm -->
      <div class="lg:col-span-3">
        <!-- Toolbar -->
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p class="text-sm text-slate-600">
            <template v-if="loading">Đang tải danh sách sản phẩm mới nhất...</template>
            <template v-else>
              Hiển thị <strong class="text-brand-900">{{ filteredProducts.length }}</strong> sản phẩm
              <span v-if="searchQuery.trim()">
                cho từ khóa "<strong>{{ searchQuery.trim() }}</strong>"
              </span>
            </template>
          </p>
          <div class="flex items-center gap-2">
            <label for="sort-select" class="text-xs font-medium text-slate-500">Sắp xếp:</label>
            <select
              id="sort-select"
              v-model="sortBy"
              class="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-brand-600 focus:outline-none"
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
              <option value="name">Tên A – Z</option>
            </select>
          </div>
        </div>

        <!-- Skeleton loading khi tải lần đầu từ Contentful -->
        <div v-if="loading" class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div
            v-for="n in 6"
            :key="`catalog-sk-${n}`"
            class="card-surface animate-pulse overflow-hidden"
          >
            <div class="aspect-square bg-slate-200" />
            <div class="space-y-3 p-4">
              <div class="h-3 w-1/2 rounded bg-slate-100" />
              <div class="h-4 w-full rounded bg-slate-200" />
              <div class="h-5 w-2/3 rounded bg-slate-200" />
              <div class="grid grid-cols-2 gap-2 pt-1">
                <div class="h-8 rounded-lg bg-slate-100" />
                <div class="h-8 rounded-lg bg-slate-200" />
              </div>
            </div>
          </div>
        </div>

        <!-- Grid -->
        <div v-else-if="filteredProducts.length > 0" class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
        </div>

        <!-- Empty state -->
        <div v-else class="card-surface flex flex-col items-center justify-center px-6 py-16 text-center">
          <div class="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <AppIcon name="search" class="h-6 w-6" />
          </div>
          <h3 class="text-base font-bold text-slate-800">Không tìm thấy sản phẩm phù hợp</h3>
          <p class="mt-1 max-w-sm text-sm text-slate-500">
            Thử thay đổi bộ lọc mức cân, thương hiệu hoặc xóa từ khóa tìm kiếm.
          </p>
          <button type="button" class="btn-primary mt-5" @click="resetFilters">
            Xem tất cả sản phẩm
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
