<script setup lang="ts">
import type { SiteSettings } from '~/types'

defineProps<{
  settings: SiteSettings
}>()
</script>

<template>
  <div class="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:right-6">
    <!-- Chat Zalo -->
    <a
      :href="toZaloHref(settings.zaloPhone)"
      target="_blank"
      rel="noopener noreferrer"
      class="group flex items-center gap-2 rounded-full bg-[#0068ff] px-3.5 py-2.5 text-white shadow-lg transition hover:scale-105 hover:bg-[#0056d6]"
      aria-label="Chat Zalo tư vấn"
    >
      <span class="hidden text-xs font-bold sm:inline">Chat Zalo</span>
      <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-black text-[#0068ff]">
        Z
      </span>
    </a>

    <!-- Gọi trực tiếp -->
    <a
      :href="toTelHref(settings.hotline)"
      class="pulse-ring relative flex items-center gap-2 rounded-full bg-accent-600 px-4 py-3 text-white shadow-xl transition hover:scale-105 hover:bg-accent-700"
      aria-label="Gọi điện tư vấn ngay"
    >
      <AppIcon name="phone" class="h-5 w-5" />
      <span class="text-xs font-extrabold tracking-wide sm:text-sm">{{ settings.hotline }}</span>
    </a>
  </div>
</template>
