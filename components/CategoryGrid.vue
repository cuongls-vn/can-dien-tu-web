<script setup lang="ts">
import type { Category } from '~/types'

defineProps<{
  categories: Category[]
}>()
</script>

<template>
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
    <NuxtLink
      v-for="cat in categories"
      :key="cat.id"
      :to="`/danh-muc/${cat.slug}`"
      class="card-surface group relative flex flex-col overflow-hidden p-4 hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-card-hover"
    >
      <span
        v-if="cat.badge"
        class="absolute right-3 top-3 z-10 rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700"
      >
        {{ cat.badge }}
      </span>
      <div class="mb-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-slate-50 p-3">
        <img
          :src="cat.image"
          :alt="cat.name"
          class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <h3 class="text-sm font-bold text-slate-900 transition group-hover:text-brand-700 sm:text-base">
        {{ cat.name }}
      </h3>
      <p class="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
        {{ cat.description }}
      </p>
      <span class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 transition group-hover:gap-2 group-hover:text-accent-600">
        <span>Xem sản phẩm</span>
        <AppIcon name="arrow-right" class="h-3.5 w-3.5" />
      </span>
    </NuxtLink>
  </div>
</template>
