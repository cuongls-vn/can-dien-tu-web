<script setup lang="ts">
const { settings, categories, products } = useStoreData()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-slate-50 text-slate-800">
    <SiteHeader :settings="settings" :categories="categories" :products="products" />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter :settings="settings" :categories="categories" />
    <FloatingContact :settings="settings" />
  </div>
</template>
