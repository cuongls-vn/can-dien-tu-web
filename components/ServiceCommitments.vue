<script setup lang="ts">
import type { ServiceCommitment } from '~/types'

defineProps<{
  commitments: ServiceCommitment[]
}>()
</script>

<template>
  <section class="container-app relative z-20 -mt-8">
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="item in commitments"
        :key="item.id"
        class="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-card transition hover:border-brand-300"
      >
        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <AppIcon :name="item.icon" class="h-5 w-5" />
        </div>
        <div>
          <h3 class="text-sm font-extrabold uppercase tracking-tight text-brand-900">
            {{ item.title }}
          </h3>
          <p class="mt-1 text-xs leading-relaxed text-slate-600">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
