<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const { settings, products, pending } = useStoreData()

const product = computed(() => products.value.find(p => p.slug === slug.value) || null)

const selectedImageIndex = ref(0)
watch(slug, () => {
  selectedImageIndex.value = 0
})

const activeImage = computed(() =>
  product.value?.images[selectedImageIndex.value] || product.value?.images[0] || '/images/cat-can-ban.jpg'
)

const relatedProducts = computed(() => {
  if (!product.value) return []
  const sameCategory = products.value.filter(
    p => p.slug !== product.value!.slug && p.categorySlug === product.value!.categorySlug
  )
  if (sameCategory.length >= 4) return sameCategory.slice(0, 4)
  const others = products.value.filter(
    p => p.slug !== product.value!.slug && p.categorySlug !== product.value!.categorySlug
  )
  return [...sameCategory, ...others].slice(0, 4)
})

useHead(() => ({
  title: product.value
    ? `${product.value.name} — ${settings.value.shortName}`
    : `Sản phẩm — ${settings.value.shortName}`,
  meta: [
    {
      name: 'description',
      content: product.value?.shortDescription || 'Chi tiết sản phẩm cân điện tử chính hãng.'
    }
  ]
}))
</script>

<template>
  <div class="container-app py-8 sm:py-10">
    <!-- Skeleton loading khi mở trực tiếp đường dẫn sản phẩm mới từ Contentful -->
    <div v-if="pending" class="card-surface grid animate-pulse grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <div class="aspect-square rounded-xl bg-slate-200" />
      </div>
      <div class="space-y-4 lg:col-span-7">
        <div class="h-5 w-1/3 rounded bg-slate-100" />
        <div class="h-8 w-4/5 rounded bg-slate-200" />
        <div class="h-14 w-full rounded-xl bg-slate-100" />
        <div class="space-y-2">
          <div class="h-4 w-full rounded bg-slate-100" />
          <div class="h-4 w-5/6 rounded bg-slate-100" />
          <div class="h-4 w-2/3 rounded bg-slate-100" />
        </div>
        <div class="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
          <div class="h-12 rounded-lg bg-slate-200" />
          <div class="h-12 rounded-lg bg-slate-200" />
        </div>
      </div>
    </div>

    <!-- Product not found -->
    <div v-else-if="!product" class="card-surface mx-auto max-w-lg p-10 text-center">
      <h1 class="text-xl font-extrabold text-brand-900">Không tìm thấy sản phẩm</h1>
      <p class="mt-2 text-sm text-slate-600">Sản phẩm có thể đã thay đổi đường dẫn hoặc ngừng kinh doanh.</p>
      <NuxtLink to="/san-pham" class="btn-primary mt-5">Quay lại cửa hàng</NuxtLink>
    </div>

    <template v-else>
      <!-- Breadcrumb -->
      <nav class="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <NuxtLink to="/" class="hover:text-brand-700">Trang chủ</NuxtLink>
        <AppIcon name="chevron-right" class="h-3.5 w-3.5" />
        <NuxtLink :to="`/danh-muc/${product.categorySlug}`" class="hover:text-brand-700">
          {{ product.categoryName }}
        </NuxtLink>
        <AppIcon name="chevron-right" class="h-3.5 w-3.5" />
        <span class="font-semibold text-brand-800">{{ product.name }}</span>
      </nav>

      <!-- Khối thông tin chính -->
      <div class="card-surface grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
        <!-- Hình ảnh -->
        <div class="lg:col-span-5">
          <div class="aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white p-5">
            <img
              :src="activeImage"
              :alt="product.name"
              class="h-full w-full object-contain"
            />
          </div>
          <div v-if="product.images.length > 1" class="mt-3 flex gap-2">
            <button
              v-for="(img, idx) in product.images"
              :key="img + idx"
              type="button"
              class="h-16 w-16 overflow-hidden rounded-lg border-2 bg-white p-1 transition"
              :class="idx === selectedImageIndex ? 'border-brand-700' : 'border-slate-200 hover:border-brand-300'"
              @click="selectedImageIndex = idx"
            >
              <img :src="img" :alt="`${product.name} ${idx + 1}`" class="h-full w-full object-contain" />
            </button>
          </div>
        </div>

        <!-- Chi tiết & CTA -->
        <div class="flex flex-col lg:col-span-7">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="rounded-md bg-brand-50 px-2.5 py-1 font-bold uppercase text-brand-700">
              {{ product.categoryName }}
            </span>
            <span class="rounded-md bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
              Hãng: {{ product.brand }}
            </span>
            <span
              v-if="product.sku"
              class="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-600"
            >
              Mã: {{ product.sku }}
            </span>
            <span
              class="rounded-md px-2.5 py-1 font-semibold"
              :class="product.inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'"
            >
              {{ product.inStock ? 'Còn hàng' : 'Đặt trước' }}
            </span>
          </div>

          <h1 class="mt-3 text-2xl font-extrabold leading-tight text-brand-950 sm:text-3xl">
            {{ product.name }}
          </h1>

          <!-- Giá -->
          <div class="mt-4 flex flex-wrap items-baseline gap-3 rounded-xl border border-accent-100 bg-accent-50/70 px-4 py-3">
            <span class="text-xs font-semibold uppercase tracking-wide text-slate-600">Giá bán:</span>
            <span class="text-2xl font-extrabold text-accent-600 sm:text-3xl">
              {{ formatPrice(product.price, product.priceLabel) }}
            </span>
            <span
              v-if="product.price && product.originalPrice && product.originalPrice > product.price"
              class="text-sm text-slate-400 line-through"
            >
              {{ formatPrice(product.originalPrice) }}
            </span>
            <span v-if="product.price" class="text-xs text-slate-500">(Chưa gồm VAT)</span>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-slate-600">
            {{ product.shortDescription }}
          </p>

          <!-- Điểm nổi bật ngắn -->
          <div class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div class="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
              <AppIcon name="scale" class="h-4 w-4 shrink-0 text-brand-700" />
              <span>Mức cân: <strong>{{ product.capacityLabel }}</strong></span>
            </div>
            <div class="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
              <AppIcon name="shield" class="h-4 w-4 shrink-0 text-brand-700" />
              <span>Bảo hành: <strong>{{ product.warrantyMonths }} tháng</strong></span>
            </div>
            <div v-if="product.origin" class="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
              <AppIcon name="award" class="h-4 w-4 shrink-0 text-brand-700" />
              <span>Xuất xứ: <strong>{{ product.origin }}</strong></span>
            </div>
            <div class="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
              <AppIcon name="truck" class="h-4 w-4 shrink-0 text-brand-700" />
              <span>Giao hàng: <strong>Tận nơi 24/7</strong></span>
            </div>
          </div>

          <!-- Tính năng -->
          <div v-if="product.features.length" class="mt-5">
            <p class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Ưu điểm nổi bật</p>
            <ul class="space-y-1.5">
              <li
                v-for="feat in product.features"
                :key="feat"
                class="flex items-start gap-2 text-sm text-slate-700"
              >
                <AppIcon name="check" class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>

          <!-- Nút gọi tư vấn / Đặt hàng nhanh -->
          <div class="mt-6 flex flex-wrap gap-3 pt-2">
            <a :href="toTelHref(settings.hotline)" class="btn-accent flex-1 py-3 text-sm sm:text-base">
              <AppIcon name="phone" class="h-5 w-5" />
              <span>Gọi tư vấn ngay: {{ settings.hotline }}</span>
            </a>
            <a
              :href="toZaloHref(settings.zaloPhone)"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0068ff] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0056d6] sm:text-base"
            >
              <span class="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-black text-[#0068ff]">
                Z
              </span>
              <span>Chat Zalo đặt hàng nhanh</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Thông số kỹ thuật & Mô tả chi tiết -->
      <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <!-- Mô tả -->
        <div class="card-surface p-6 lg:col-span-7">
          <h2 class="border-b border-slate-100 pb-3 text-base font-extrabold uppercase tracking-wide text-brand-900">
            Mô tả chi tiết sản phẩm
          </h2>
          <p class="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700">
            {{ product.description }}
          </p>
        </div>

        <!-- Bảng thông số kỹ thuật -->
        <div class="card-surface p-6 lg:col-span-5">
          <h2 class="border-b border-slate-100 pb-3 text-base font-extrabold uppercase tracking-wide text-brand-900">
            Thông số kỹ thuật
          </h2>
          <div v-if="product.specs.length" class="mt-3 overflow-hidden rounded-lg border border-slate-200">
            <table class="w-full text-sm">
              <tbody class="divide-y divide-slate-200">
                <tr
                  v-for="(spec, idx) in product.specs"
                  :key="spec.label"
                  :class="idx % 2 === 0 ? 'bg-slate-50/80' : 'bg-white'"
                >
                  <th class="w-2/5 px-3.5 py-2.5 text-left font-semibold text-slate-700">
                    {{ spec.label }}
                  </th>
                  <td class="px-3.5 py-2.5 text-slate-600">
                    {{ spec.value }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-else class="mt-4 text-sm text-slate-500">
            Liên hệ hotline <strong>{{ settings.hotline }}</strong> để nhận bảng thông số kỹ thuật chi tiết.
          </p>
        </div>
      </div>

      <!-- Sản phẩm liên quan -->
      <section v-if="relatedProducts.length" class="mt-14">
        <div class="mb-5 flex items-end justify-between">
          <h2 class="section-heading">Sản phẩm liên quan</h2>
          <NuxtLink
            :to="`/danh-muc/${product.categorySlug}`"
            class="text-sm font-semibold text-brand-700 hover:text-accent-600"
          >
            Xem thêm →
          </NuxtLink>
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard v-for="item in relatedProducts" :key="item.id" :product="item" />
        </div>
      </section>
    </template>
  </div>
</template>
