<script setup lang="ts">
import type { HeroBanner } from '~/types'

const props = defineProps<{
  banners: HeroBanner[]
}>()

const activeIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const activeBanner = computed(() => props.banners[activeIndex.value] || props.banners[0])

const next = () => {
  if (props.banners.length <= 1) return
  activeIndex.value = (activeIndex.value + 1) % props.banners.length
}

const stopAuto = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const startAuto = () => {
  if (props.banners.length <= 1) return
  stopAuto()
  timer = setInterval(next, 6000)
}

onMounted(startAuto)
onBeforeUnmount(stopAuto)
</script>

<template>
  <section
    class="relative overflow-hidden bg-brand-950"
    @mouseenter="stopAuto"
    @mouseleave="startAuto"
  >
    <div v-if="activeBanner" class="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[470px]">
      <!-- Ảnh nền -->
      <img
        :src="activeBanner.image"
        :alt="activeBanner.title"
        class="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
      />
      <!-- Lớp phủ gradient giúp chữ luôn rõ nét -->
      <div class="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-900/80 to-brand-900/25" />

      <div class="container-app relative z-10 flex min-h-[380px] items-center py-12 sm:min-h-[430px] lg:min-h-[470px]">
        <div class="max-w-2xl text-white">
          <span
            v-if="activeBanner.badge"
            class="inline-flex items-center gap-1.5 rounded-full border border-accent-400/40 bg-accent-600/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-200"
          >
            <AppIcon name="award" class="h-3.5 w-3.5" />
            <span>{{ activeBanner.badge }}</span>
          </span>

          <h1 class="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {{ activeBanner.title }}
            <span v-if="activeBanner.highlight" class="block text-accent-400">
              {{ activeBanner.highlight }}
            </span>
          </h1>

          <p class="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {{ activeBanner.subtitle }}
          </p>

          <div class="mt-7 flex flex-wrap gap-3">
            <NuxtLink :to="activeBanner.ctaLink" class="btn-accent px-6 py-3 text-sm sm:text-base">
              <span>{{ activeBanner.ctaText }}</span>
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </NuxtLink>
            <NuxtLink
              v-if="activeBanner.secondaryCtaText && activeBanner.secondaryCtaLink"
              :to="activeBanner.secondaryCtaLink"
              class="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
            >
              <AppIcon name="wrench" class="h-4 w-4" />
              <span>{{ activeBanner.secondaryCtaText }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Dots chuyển slide -->
      <div
        v-if="banners.length > 1"
        class="container-app absolute bottom-5 left-0 right-0 z-10 flex items-center gap-2"
      >
        <button
          v-for="(banner, idx) in banners"
          :key="banner.id"
          type="button"
          class="h-2 rounded-full transition-all"
          :class="idx === activeIndex ? 'w-8 bg-accent-500' : 'w-2.5 bg-white/40 hover:bg-white/70'"
          :aria-label="`Xem banner ${idx + 1}`"
          @click="activeIndex = idx"
        />
      </div>
    </div>
  </section>
</template>
