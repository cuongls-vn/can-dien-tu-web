<script setup lang="ts">
const { settings, categories, products, pending } = useStoreData()

const featuredCategories = computed(() =>
  categories.value.filter(c => c.featured !== false).slice(0, 8)
)

const bestSellerProducts = computed(() => {
  const best = products.value.filter(p => p.isBestSeller)
  return (best.length >= 4 ? best : products.value).slice(0, 8)
})

useHead(() => ({
  title: `${settings.value.shortName} — ${settings.value.slogan}`
}))
</script>

<template>
  <div>
    <!-- Hero Banner -->
    <HeroCarousel :banners="settings.banners" />

    <!-- 4 khối cam kết dịch vụ -->
    <ServiceCommitments :commitments="settings.serviceCommitments" />

    <!-- Danh mục sản phẩm -->
    <section class="container-app mt-14">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
            Đa dạng chủng loại & tải trọng
          </p>
          <h2 class="section-heading mt-1">Danh mục sản phẩm</h2>
        </div>
        <NuxtLink
          to="/san-pham"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition hover:text-accent-600"
        >
          <span>Xem tất cả</span>
          <AppIcon name="arrow-right" class="h-4 w-4" />
        </NuxtLink>
      </div>
      <div v-if="pending" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <div
          v-for="n in 8"
          :key="`cat-sk-${n}`"
          class="card-surface animate-pulse p-4"
        >
          <div class="mb-3 aspect-[4/3] rounded-lg bg-slate-200" />
          <div class="h-4 w-3/4 rounded bg-slate-200" />
          <div class="mt-2 h-3 w-full rounded bg-slate-100" />
        </div>
      </div>
      <CategoryGrid v-else :categories="featuredCategories" />
    </section>

    <!-- Sản phẩm bán chạy -->
    <section class="mt-16 bg-white py-14 border-y border-slate-200/70">
      <div class="container-app">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
              Được khách hàng tin dùng nhất
            </p>
            <h2 class="section-heading mt-1">Sản phẩm bán chạy</h2>
          </div>
          <NuxtLink
            to="/san-pham"
            class="btn-outline px-4 py-2 text-xs sm:text-sm"
          >
            <span>Tất cả sản phẩm</span>
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </NuxtLink>
        </div>

        <div v-if="pending" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="n in 4"
            :key="`prod-sk-${n}`"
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
        <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard v-for="product in bestSellerProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <!-- Banner kêu gọi dịch vụ sửa chữa -->
    <section class="container-app mt-14">
      <div class="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-900 to-brand-700 p-7 text-white shadow-lg sm:p-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-200">
            <AppIcon name="wrench" class="h-3.5 w-3.5" />
            <span>Hỗ trợ kỹ thuật tận nơi</span>
          </span>
          <h2 class="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
            Dịch Vụ Sửa Chữa, Hiệu Chuẩn & Kiểm Định Cân Điện Tử 24/7
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
            Chuyên khắc phục nhanh mọi lỗi cân nhảy số, lệch tải, hỏng loadcell, chai pin, thay đầu cân chính hãng cho cân bàn, cân sàn và trạm cân xe tải.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a :href="toTelHref(settings.hotline)" class="btn-accent">
              <AppIcon name="phone" class="h-4 w-4" />
              <span>Gọi kỹ thuật: {{ settings.hotline }}</span>
            </a>
            <NuxtLink
              to="/dich-vu"
              class="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <span>Xem bảng dịch vụ</span>
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </NuxtLink>
          </div>
        </div>
        <div class="flex justify-center lg:col-span-5">
          <img
            src="/images/service-repair.svg"
            alt="Dịch vụ sửa chữa và hiệu chuẩn cân điện tử"
            class="max-h-60 w-auto rounded-xl bg-white/95 p-3 shadow-md"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <!-- Dải logo thương hiệu nổi bật -->
    <section class="container-app mt-14">
      <div class="mb-6 text-center">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-600">
          Đối tác nhập khẩu chính hãng
        </p>
        <h2 class="section-heading mt-1">Thương hiệu nổi bật</h2>
      </div>
      <BrandStrip :brands="settings.brands" />
    </section>
  </div>
</template>
