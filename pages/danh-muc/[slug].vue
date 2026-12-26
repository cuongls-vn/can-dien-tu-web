<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const { settings, categories, products, pending } = useStoreData()

const currentCategory = computed(() =>
  categories.value.find(c => c.slug === slug.value) || null
)

useHead(() => ({
  title: `${currentCategory.value?.name || 'Danh mục sản phẩm'} — ${settings.value.shortName}`,
  meta: [
    {
      name: 'description',
      content: currentCategory.value?.description || 'Danh mục thiết bị cân điện tử chính hãng.'
    }
  ]
}))
</script>

<template>
  <ProductCatalog
    :products="products"
    :categories="categories"
    :loading="pending"
    :initial-category-slug="slug"
    :page-title="currentCategory?.name || 'Danh mục sản phẩm'"
    :page-description="currentCategory?.description"
  />
</template>
