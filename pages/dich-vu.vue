<script setup lang="ts">
const { settings } = useStoreData()

const repairServices = [
  {
    title: 'Sửa chữa cân bàn & cân tính tiền',
    desc: 'Khắc phục lỗi nhảy số, không lên nguồn, hư bàn phím, liệt nút nhấn, chai bình ắc quy, sai số khi đặt hàng lệch góc.',
    items: ['Thay pin sạc, adapter chính hãng', 'Sửa bo mạch & đầu cân A12E, A9, T7E', 'Hiệu chuẩn nhanh tại xưởng hoặc tận nơi']
  },
  {
    title: 'Sửa chữa cân sàn & cân treo điện tử',
    desc: 'Kiểm tra hệ thống dây tín hiệu bị đứt/chuột cắn, thay thế loadcell Keli / Zemic chính hãng, cân bằng 4 góc sàn cân.',
    items: ['Thay loadcell SQB, H8C, cảm biến lực IP68', 'Chống nhiễu, thay hộp nối tín hiệu Inox', 'Thay pin & remote điều khiển cân treo']
  },
  {
    title: 'Bảo trì & sửa chữa trạm cân xe tải',
    desc: 'Xử lý sự cố cân ô tô 40–120 tấn sau mưa bão, sét đánh, nâng cấp đầu cân kỹ thuật số, cài đặt lại phần mềm in phiếu cân.',
    items: ['Nâng cấp từ hệ Analog sang Digital', 'Kiểm tra & thay loadcell trụ / bi cầu', 'Cài đặt phần mềm quản lý, camera biển số']
  },
  {
    title: 'Kiểm định & hiệu chuẩn đo lường',
    desc: 'Hỗ trợ chuẩn bị quả cân chuẩn M1, căn chỉnh sai số đạt chuẩn TCVN và phối hợp đơn vị kiểm định nhà nước cấp tem.',
    items: ['Hiệu chuẩn định kỳ cho nhà máy ISO', 'Cung cấp giấy chứng nhận hiệu chuẩn', 'Cho thuê quả cân chuẩn kiểm định']
  }
]

const workflow = [
  { step: '01', title: 'Tiếp nhận sự cố', text: 'Gọi Hotline hoặc gửi hình ảnh/video lỗi qua Zalo để kỹ thuật viên chẩn đoán sơ bộ.' },
  { step: '02', title: 'Kiểm tra & báo giá', text: 'Kỹ thuật kiểm tra trực tiếp, thông báo rõ nguyên nhân và chi phí minh bạch trước khi sửa.' },
  { step: '03', title: 'Sửa chữa & hiệu chuẩn', text: 'Thay thế linh kiện chính hãng, cân chỉnh lại bằng quả cân chuẩn đảm bảo độ chính xác cao.' },
  { step: '04', title: 'Bàn giao & bảo hành', text: 'Nghiệm thu cùng khách hàng, xuất hóa đơn VAT và bảo hành linh kiện từ 6–12 tháng.' }
]

useHead(() => ({
  title: `Dịch vụ sửa cân điện tử — ${settings.value.shortName}`
}))
</script>

<template>
  <div class="container-app py-8 sm:py-12">
    <!-- Hero -->
    <div class="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-700 p-7 text-white shadow-lg sm:p-10 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-200">
          <AppIcon name="wrench" class="h-3.5 w-3.5" />
          <span>Kỹ thuật viên lưu động 24/7</span>
        </span>
        <h1 class="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">
          Dịch Vụ Sửa Chữa & Hiệu Chuẩn Cân Điện Tử Tận Nơi
        </h1>
        <p class="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
          {{ settings.shortName }} nhận sửa chữa nhanh mọi dòng cân công nghiệp, thương mại và phòng thí nghiệm với linh kiện chính hãng sẵn kho và chế độ bảo hành uy tín.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a :href="toTelHref(settings.hotline)" class="btn-accent px-6 py-3">
            <AppIcon name="phone" class="h-4 w-4" />
            <span>Gọi kỹ thuật: {{ settings.hotline }}</span>
          </a>
          <a
            :href="toZaloHref(settings.zaloPhone)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <span>Gửi ảnh lỗi qua Zalo</span>
          </a>
        </div>
      </div>
      <div class="flex justify-center lg:col-span-5">
        <img
          src="/images/service-repair.svg"
          alt="Dịch vụ sửa chữa cân điện tử"
          class="max-h-64 w-auto rounded-xl bg-white p-3 shadow-md"
        />
      </div>
    </div>

    <!-- Hạng mục dịch vụ -->
    <section class="mt-12">
      <div class="mb-6">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-600">Chuyên môn sâu rộng</p>
        <h2 class="section-heading mt-1">Các hạng mục sửa chữa chính</h2>
      </div>
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div v-for="svc in repairServices" :key="svc.title" class="card-surface p-6">
          <h3 class="text-lg font-extrabold text-brand-900">{{ svc.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ svc.desc }}</p>
          <ul class="mt-4 space-y-2">
            <li v-for="item in svc.items" :key="item" class="flex items-start gap-2 text-sm text-slate-700">
              <AppIcon name="check" class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Quy trình làm việc -->
    <section class="mt-14">
      <div class="mb-6 text-center">
        <p class="text-xs font-bold uppercase tracking-widest text-accent-600">Nhanh chóng & minh bạch</p>
        <h2 class="section-heading mt-1">Quy trình tiếp nhận sửa chữa</h2>
      </div>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="item in workflow" :key="item.step" class="card-surface p-5">
          <span class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-sm font-black text-white">
            {{ item.step }}
          </span>
          <h3 class="mt-4 text-base font-bold text-brand-900">{{ item.title }}</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-slate-600">{{ item.text }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
