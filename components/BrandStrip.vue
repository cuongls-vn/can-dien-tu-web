<script setup lang="ts">
import type { BrandItem } from '~/types'

defineProps<{
  brands: BrandItem[]
}>()
</script>

<template>
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
    <NuxtLink
      v-for="brand in brands"
      :key="brand.slug"
      :to="{ path: '/san-pham', query: { brand: brand.slug } }"
      class="card-surface group flex flex-col items-center justify-center px-3 py-4 text-center hover:border-brand-400 hover:bg-brand-50/40"
      :title="`Xem sản phẩm thương hiệu ${brand.name}`"
    >
      <img
        v-if="brand.logoUrl"
        :src="brand.logoUrl"
        :alt="brand.name"
        class="h-8 object-contain"
      />
      <span
        v-else
        class="text-lg font-black tracking-wider text-brand-900 transition group-hover:text-accent-600"
      >
        {{ brand.name }}
      </span>
      <span class="mt-1 text-[10px] font-medium text-slate-500">{{ brand.country }}</span>
    </NuxtLink>
  </div>
</template>
