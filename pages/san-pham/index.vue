<script setup lang="ts">
const { settings, categories, products, pending } = useStoreData()

useHead(() => ({
  title: `Cửa hàng sản phẩm — ${settings.value.shortName}`
}))
</script>

<template>
  <ProductCatalog
    :products="products"
    :categories="categories"
    :loading="pending"
    page-title="Tất cả sản phẩm cân điện tử"
    page-description="Khám phá trọn bộ thiết bị cân điện tử chính hãng từ 220g đến 120 tấn: cân bàn, cân sàn, cân xe tải, cân treo, cân tính tiền, cân phân tích và phụ kiện thay thế."
  />
</template>
