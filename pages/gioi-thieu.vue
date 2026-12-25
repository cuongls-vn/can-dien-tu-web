<script setup lang="ts">
const { settings } = useStoreData()

const stats = [
  { value: '10+', label: 'Năm kinh nghiệm ngành cân điện tử' },
  { value: '5.000+', label: 'Khách hàng doanh nghiệp & cửa hàng' },
  { value: '12–24', label: 'Tháng bảo hành chính hãng' },
  { value: '24/7', label: 'Hỗ trợ kỹ thuật & giao hàng nhanh' }
]

const values = [
  {
    title: 'Sản phẩm chính hãng 100%',
    desc: 'Phân phối trực tiếp từ các thương hiệu uy tín như CAS, Ohaus, Yaohua, Keli, Zemic, Shinko, Jadever với đầy đủ chứng từ CO/CQ.'
  },
  {
    title: 'Tư vấn đúng nhu cầu — tiết kiệm chi phí',
    desc: 'Đội ngũ kỹ thuật hiểu sâu từng môi trường sử dụng (khô, ẩm ướt, hóa chất, chịu tải nặng) giúp khách hàng chọn đúng dòng cân bền nhất.'
  },
  {
    title: 'Hậu mãi & linh kiện sẵn kho',
    desc: 'Luôn sẵn đầu cân, loadcell, pin sạc, hộp nối để thay thế nhanh, không làm gián đoạn dây chuyền sản xuất của quý khách.'
  }
]

useHead(() => ({
  title: `Giới thiệu — ${settings.value.shortName}`
}))
</script>

<template>
  <div class="container-app py-8 sm:py-12">
    <!-- Banner giới thiệu -->
    <div class="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-600">Về chúng tôi</p>
        <h1 class="mt-2 text-2xl font-extrabold leading-tight text-brand-950 sm:text-4xl">
          {{ settings.companyName }}
        </h1>
        <p class="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          Là đơn vị chuyên cung cấp thiết bị cân điện tử và giải pháp đo lường công nghiệp – thương mại uy tín tại Việt Nam.
          Chúng tôi phục vụ đa dạng phân khúc từ cửa hàng bán lẻ, phòng thí nghiệm dược phẩm, nhà máy chế biến thực phẩm – thủy sản
          cho đến các trạm cân xe tải 120 tấn tại khu công nghiệp và bến bãi.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <NuxtLink to="/san-pham" class="btn-primary">
            <span>Khám phá sản phẩm</span>
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </NuxtLink>
          <NuxtLink to="/lien-he" class="btn-outline">Liên hệ hợp tác</NuxtLink>
        </div>
      </div>
      <div class="lg:col-span-5">
        <img
          src="/images/cat-can-xe-tai.jpg"
          alt="Trạm cân xe tải công nghiệp"
          class="aspect-[4/3] w-full rounded-xl object-cover shadow-md"
        />
      </div>
    </div>

    <!-- Số liệu nổi bật -->
    <div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div v-for="stat in stats" :key="stat.label" class="card-surface p-5 text-center">
        <p class="text-2xl font-black text-brand-700 sm:text-3xl">{{ stat.value }}</p>
        <p class="mt-1 text-xs font-medium text-slate-600 sm:text-sm">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Giá trị cốt lõi -->
    <section class="mt-12">
      <h2 class="section-heading mb-6">Cam kết chất lượng</h2>
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div v-for="item in values" :key="item.title" class="card-surface p-6">
          <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
            <AppIcon name="shield" class="h-5 w-5" />
          </div>
          <h3 class="text-base font-extrabold text-brand-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Chi nhánh -->
    <section class="mt-12">
      <h2 class="section-heading mb-6">Hệ thống chi nhánh & kho hàng</h2>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div v-for="branch in settings.branches" :key="branch.name" class="card-surface p-5">
          <h3 class="text-base font-bold text-brand-900">{{ branch.name }}</h3>
          <p class="mt-2 flex items-start gap-2 text-sm text-slate-600">
            <AppIcon name="map-pin" class="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
            <span>{{ branch.address }}</span>
          </p>
          <p class="mt-2 flex items-center gap-2 text-sm text-slate-700">
            <AppIcon name="phone" class="h-4 w-4 shrink-0 text-brand-700" />
            <a :href="toTelHref(branch.phone)" class="font-bold text-brand-700 hover:underline">
              {{ branch.phone }}
            </a>
          </p>
          <p v-if="branch.hours" class="mt-1.5 flex items-center gap-2 text-xs text-slate-500">
            <AppIcon name="clock" class="h-3.5 w-3.5 shrink-0" />
            <span>{{ branch.hours }}</span>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
