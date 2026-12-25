<script setup lang="ts">
const { settings } = useStoreData()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: 'Báo giá sản phẩm mới',
  message: ''
})

const submitted = ref(false)

const handleSubmit = () => {
  submitted.value = true
}

const mailtoLink = computed(() => {
  const subject = encodeURIComponent(`[Website] ${form.subject} - ${form.name || 'Khách hàng'}`)
  const body = encodeURIComponent(
    `Họ tên: ${form.name}\nSố điện thoại: ${form.phone}\nEmail: ${form.email}\nNội dung:\n${form.message}`
  )
  return `mailto:${settings.value.email}?subject=${subject}&body=${body}`
})

useHead(() => ({
  title: `Liên hệ — ${settings.value.shortName}`
}))
</script>

<template>
  <div class="container-app py-8 sm:py-12">
    <div class="mb-8">
      <p class="text-xs font-bold uppercase tracking-widest text-accent-600">Hỗ trợ nhanh 24/7</p>
      <h1 class="section-heading mt-1 text-2xl sm:text-3xl">Liên hệ tư vấn & báo giá</h1>
      <p class="mt-2 max-w-2xl text-sm text-slate-600">
        Để lại thông tin hoặc gọi trực tiếp Hotline để nhận tư vấn chọn mức cân phù hợp và báo giá tốt nhất trong 5 phút.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <!-- Thông tin liên hệ -->
      <div class="space-y-4 lg:col-span-5">
        <div class="card-surface p-6">
          <h2 class="text-base font-extrabold uppercase tracking-wide text-brand-900">
            {{ settings.companyName }}
          </h2>
          <ul class="mt-4 space-y-3 text-sm text-slate-700">
            <li class="flex items-start gap-3">
              <AppIcon name="building" class="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
              <span>Mã số thuế: <strong>{{ settings.taxCode }}</strong></span>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="map-pin" class="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
              <span>{{ settings.address }}</span>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="phone" class="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
              <span>
                Hotline:
                <a :href="toTelHref(settings.hotline)" class="font-extrabold text-accent-600 hover:underline">
                  {{ settings.hotline }}
                </a>
                <span v-if="settings.hotlineSecondary"> / {{ settings.hotlineSecondary }}</span>
              </span>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="mail" class="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
              <a :href="`mailto:${settings.email}`" class="hover:text-brand-700 hover:underline">
                {{ settings.email }}
              </a>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="clock" class="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
              <span>{{ settings.workingHours }}</span>
            </li>
          </ul>

          <div class="mt-5 flex flex-wrap gap-2.5">
            <a :href="toTelHref(settings.hotline)" class="btn-accent flex-1">
              <AppIcon name="phone" class="h-4 w-4" />
              <span>Gọi ngay</span>
            </a>
            <a
              :href="toZaloHref(settings.zaloPhone)"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0068ff] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0056d6]"
            >
              <span>Chat Zalo</span>
            </a>
          </div>
        </div>

        <div class="card-surface p-6">
          <h3 class="text-sm font-extrabold uppercase tracking-wide text-brand-900">
            Hệ thống chi nhánh
          </h3>
          <div class="mt-4 space-y-3">
            <div
              v-for="branch in settings.branches"
              :key="branch.name"
              class="rounded-lg border border-slate-100 bg-slate-50 p-3.5 text-sm"
            >
              <p class="font-bold text-slate-900">{{ branch.name }}</p>
              <p class="mt-1 text-xs text-slate-600">{{ branch.address }}</p>
              <p class="mt-1 text-xs">
                ĐT:
                <a :href="toTelHref(branch.phone)" class="font-semibold text-brand-700 hover:underline">
                  {{ branch.phone }}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Form liên hệ -->
      <div class="card-surface p-6 sm:p-8 lg:col-span-7">
        <h2 class="text-lg font-extrabold text-brand-900">Gửi yêu cầu báo giá nhanh</h2>
        <p class="mt-1 text-xs text-slate-500">
          Do website chạy ở chế độ tĩnh (SSG), sau khi nhấn gửi bạn có thể chuyển tiếp ngay qua Email hoặc Zalo/Hotline.
        </p>

        <form class="mt-5 space-y-4" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Họ và tên *
              </label>
              <input
                v-model="form.name"
                type="text"
                required
                placeholder="Nguyễn Văn A"
                class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Số điện thoại *
              </label>
              <input
                v-model="form.phone"
                type="tel"
                required
                placeholder="09xx xxx xxx"
                class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Email
              </label>
              <input
                v-model="form.email"
                type="email"
                placeholder="email@congty.vn"
                class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Nhu cầu
              </label>
              <select
                v-model="form.subject"
                class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
              >
                <option>Báo giá sản phẩm mới</option>
                <option>Tư vấn lắp đặt trạm cân xe tải</option>
                <option>Sửa chữa & thay linh kiện cân</option>
                <option>Kiểm định / hiệu chuẩn cân</option>
                <option>Hợp tác đại lý</option>
              </select>
            </div>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
              Nội dung chi tiết *
            </label>
            <textarea
              v-model="form.message"
              required
              rows="5"
              placeholder="Ví dụ: Cần báo giá cân bàn điện tử 150kg dùng trong xưởng thực phẩm..."
              class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-600 focus:bg-white focus:outline-none"
            />
          </div>

          <button type="submit" class="btn-primary w-full py-3 text-sm sm:w-auto sm:px-8">
            <AppIcon name="message" class="h-4 w-4" />
            <span>Tạo yêu cầu tư vấn</span>
          </button>
        </form>

        <div
          v-if="submitted"
          class="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <p class="font-bold">Đã tạo sẵn nội dung yêu cầu của bạn!</p>
          <p class="mt-1 text-xs text-emerald-800">
            Chọn gửi qua ứng dụng Email hoặc nhắn trực tiếp Zalo/Hotline để được phản hồi nhanh nhất:
          </p>
          <div class="mt-3 flex flex-wrap gap-2">
            <a :href="mailtoLink" class="btn-primary px-4 py-2 text-xs">Gửi qua Email</a>
            <a :href="toTelHref(settings.hotline)" class="btn-accent px-4 py-2 text-xs">
              Gọi {{ settings.hotline }}
            </a>
            <a
              :href="toZaloHref(settings.zaloPhone)"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center rounded-lg bg-[#0068ff] px-4 py-2 text-xs font-semibold text-white"
            >
              Nhắn Zalo
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
