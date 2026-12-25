<script setup lang="ts">
import type { Category, SiteSettings } from '~/types'

defineProps<{
  settings: SiteSettings
  categories: Category[]
}>()

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="mt-16 border-t-4 border-accent-600 bg-brand-950 text-slate-300">
    <div class="container-app py-12 lg:py-14">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <!-- Thông tin công ty -->
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-white">
              <AppIcon name="scale" class="h-5 w-5" />
            </div>
            <div>
              <p class="text-base font-extrabold uppercase text-white">{{ settings.shortName }}</p>
              <p class="text-[11px] text-slate-400">Chính xác · Bền bỉ · Uy tín</p>
            </div>
          </div>

          <p class="text-sm font-semibold leading-relaxed text-white">
            {{ settings.companyName }}
          </p>

          <ul class="space-y-2.5 text-sm">
            <li class="flex items-start gap-2.5">
              <AppIcon name="building" class="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span>MST: <strong class="text-white">{{ settings.taxCode }}</strong></span>
            </li>
            <li class="flex items-start gap-2.5">
              <AppIcon name="phone" class="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span>
                Hotline:
                <a :href="toTelHref(settings.hotline)" class="font-bold text-white hover:text-accent-300">
                  {{ settings.hotline }}
                </a>
                <span v-if="settings.hotlineSecondary" class="text-slate-400">
                  — {{ settings.hotlineSecondary }}
                </span>
              </span>
            </li>
            <li class="flex items-start gap-2.5">
              <AppIcon name="mail" class="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <a :href="`mailto:${settings.email}`" class="hover:text-white">{{ settings.email }}</a>
            </li>
            <li class="flex items-start gap-2.5">
              <AppIcon name="clock" class="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span>{{ settings.workingHours }}</span>
            </li>
          </ul>
        </div>

        <!-- Danh mục sản phẩm -->
        <div>
          <h3 class="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Danh mục sản phẩm
          </h3>
          <ul class="space-y-2 text-sm">
            <li v-for="cat in categories" :key="cat.id">
              <NuxtLink
                :to="`/danh-muc/${cat.slug}`"
                class="flex items-center gap-2 transition hover:text-accent-300"
              >
                <AppIcon name="chevron-right" class="h-3.5 w-3.5 text-brand-400" />
                <span>{{ cat.name }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Chính sách hỗ trợ -->
        <div>
          <h3 class="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Hỗ trợ & Chính sách
          </h3>
          <ul class="space-y-3 text-sm">
            <li v-for="policy in settings.policies" :key="policy.slug">
              <NuxtLink to="/lien-he" class="block group">
                <p class="font-medium text-white transition group-hover:text-accent-300">
                  {{ policy.title }}
                </p>
                <p class="mt-0.5 text-xs leading-relaxed text-slate-400">{{ policy.summary }}</p>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Hệ thống chi nhánh -->
        <div>
          <h3 class="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Hệ thống chi nhánh
          </h3>
          <ul class="space-y-4 text-sm">
            <li v-for="branch in settings.branches" :key="branch.name" class="rounded-lg bg-brand-900/60 p-3">
              <p class="font-semibold text-white">{{ branch.name }}</p>
              <p class="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-300">
                <AppIcon name="map-pin" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-400" />
                <span>{{ branch.address }}</span>
              </p>
              <p class="mt-1.5 text-xs text-slate-300">
                ĐT:
                <a :href="toTelHref(branch.phone)" class="font-semibold text-accent-300 hover:underline">
                  {{ branch.phone }}
                </a>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10 bg-black/20">
      <div class="container-app flex flex-col items-center justify-between gap-2 py-4 text-xs text-slate-400 sm:flex-row">
        <p>© {{ currentYear }} {{ settings.companyName }}. Bảo lưu mọi quyền.</p>
        <p>Thiết bị cân điện tử chính hãng · Giao hàng & sửa chữa toàn quốc 24/7</p>
      </div>
    </div>
  </footer>
</template>
