<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{
  product: Product
}>()

const { settings } = useStoreData()

const discountPercent = computed(() => {
  if (!props.product.price || !props.product.originalPrice) return 0
  if (props.product.originalPrice <= props.product.price) return 0
  return Math.round(((props.product.originalPrice - props.product.price) / props.product.originalPrice) * 100)
})
</script>

<template>
  <article class="card-surface group flex flex-col overflow-hidden hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover">
    <!-- Ảnh sản phẩm -->
    <NuxtLink
      :to="`/san-pham/${product.slug}`"
      class="relative block aspect-square overflow-hidden bg-white p-4"
    >
      <img
        :src="product.images[0]"
        :alt="product.name"
        class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Badges -->
      <div class="absolute left-3 top-3 flex flex-col gap-1.5">
        <span
          v-if="product.isBestSeller"
          class="inline-flex items-center gap-1 rounded-md bg-accent-600 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm"
        >
          <AppIcon name="star" class="h-3 w-3" />
          <span>Bán chạy</span>
        </span>
        <span
          v-if="product.isNew"
          class="inline-flex rounded-md bg-brand-700 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm"
        >
          Mới
        </span>
      </div>

      <span
        v-if="discountPercent > 0"
        class="absolute right-3 top-3 rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm"
      >
        -{{ discountPercent }}%
      </span>
    </NuxtLink>

    <!-- Nội dung -->
    <div class="flex flex-1 flex-col border-t border-slate-100 p-4">
      <div class="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide">
        <span class="truncate text-brand-700">{{ product.categoryName }}</span>
        <span class="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">{{ product.brand }}</span>
      </div>

      <NuxtLink :to="`/san-pham/${product.slug}`" class="block">
        <h3 class="line-clamp-2 min-h-[2.6rem] text-sm font-bold leading-snug text-slate-900 transition group-hover:text-brand-700">
          {{ product.name }}
        </h3>
      </NuxtLink>

      <p class="mt-1.5 text-xs text-slate-500">
        Mức cân: <strong class="font-semibold text-slate-700">{{ product.capacityLabel }}</strong>
      </p>

      <!-- Giá -->
      <div class="mt-3 flex items-baseline gap-2">
        <span class="text-base font-extrabold text-accent-600 sm:text-lg">
          {{ formatPrice(product.price, product.priceLabel) }}
        </span>
        <span
          v-if="product.price && product.originalPrice && product.originalPrice > product.price"
          class="text-xs text-slate-400 line-through"
        >
          {{ formatPrice(product.originalPrice) }}
        </span>
      </div>

      <!-- Hành động -->
      <div class="mt-4 grid grid-cols-2 gap-2 pt-1">
        <NuxtLink
          :to="`/san-pham/${product.slug}`"
          class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
        >
          Chi tiết
        </NuxtLink>
        <a
          :href="toTelHref(settings.hotline)"
          class="inline-flex items-center justify-center gap-1 rounded-lg bg-brand-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-accent-600"
        >
          <AppIcon name="phone" class="h-3.5 w-3.5" />
          <span>Liên Hệ</span>
        </a>
      </div>
    </div>
  </article>
</template>
