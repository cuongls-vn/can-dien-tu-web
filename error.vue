<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleClear = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
    <div class="max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
      <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
        <AppIcon name="scale" class="h-8 w-8" />
      </div>
      <p class="text-sm font-bold uppercase tracking-wider text-accent-600">
        Lỗi {{ props.error?.statusCode || 404 }}
      </p>
      <h1 class="mt-2 text-2xl font-extrabold text-brand-900">
        Không tìm thấy trang bạn yêu cầu
      </h1>
      <p class="mt-3 text-sm leading-relaxed text-slate-600">
        Đường dẫn có thể đã thay đổi hoặc sản phẩm đã ngừng kinh doanh. Vui lòng quay lại trang chủ hoặc danh mục sản phẩm.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" class="btn-primary" @click="handleClear">
          Về trang chủ
        </button>
        <NuxtLink to="/san-pham" class="btn-outline" @click="clearError">
          Xem sản phẩm
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
