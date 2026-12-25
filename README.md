# Cân Điện Tử Việt Phát — Website Trưng Bày & Thương Mại Điện Tử (Nuxt SSG + Contentful + Firebase)

Dự án website trưng bày sản phẩm thiết bị cân điện tử sử dụng **Nuxt 4**, **Tailwind CSS**, **Contentful CMS** (có sẵn dữ liệu dự phòng `data/fallbackData.ts`), cấu hình build tĩnh (`nitro: { preset: 'static' }`) để deploy miễn phí lên **Firebase Hosting**.

---

## 1. Cấu trúc thư mục chính

```text
├── assets/css/main.css        # Tailwind CSS & utility classes dùng chung
├── components/                # Các component giao diện nhỏ gọn, dễ chỉnh sửa
│   ├── AppIcon.vue            # Bộ icon SVG nội bộ (không cần thư viện ngoài)
│   ├── BrandStrip.vue         # Dải logo thương hiệu nổi bật
│   ├── CategoryGrid.vue       # Lưới danh mục sản phẩm
│   ├── FloatingContact.vue    # Nút gọi trực tiếp & Chat Zalo nổi góc màn hình
│   ├── HeroCarousel.vue       # Banner trang chủ
│   ├── ProductCard.vue        # Thẻ hiển thị sản phẩm
│   ├── ProductCatalog.vue     # Khung lọc sản phẩm (dùng chung cho cửa hàng & danh mục)
│   ├── ServiceCommitments.vue # 4 khối cam kết dịch vụ
│   ├── SiteFooter.vue         # Chân trang (công ty, MST, chi nhánh, chính sách)
│   └── SiteHeader.vue         # Top-bar, logo, tìm kiếm realtime, menu dropdown
├── composables/
│   ├── useContentful.ts       # Lấy dữ liệu từ Contentful (tự fallback nếu thiếu key)
│   └── useFormatters.ts       # Định dạng giá tiền, SĐT, Zalo, bỏ dấu tiếng Việt
├── data/
│   └── fallbackData.ts        # Dữ liệu mẫu (danh mục, sản phẩm, hotline, chi nhánh...)
├── layouts/default.vue        # Layout chung
├── pages/
│   ├── index.vue              # Trang chủ
│   ├── san-pham/
│   │   ├── index.vue          # Trang cửa hàng (tất cả sản phẩm + bộ lọc)
│   │   └── [slug].vue         # Trang chi tiết sản phẩm
│   ├── danh-muc/[slug].vue    # Trang sản phẩm theo danh mục
│   ├── dich-vu.vue            # Dịch vụ sửa cân điện tử
│   ├── gioi-thieu.vue         # Giới thiệu công ty
│   └── lien-he.vue            # Liên hệ & yêu cầu báo giá
├── public/images/             # Hình ảnh sản phẩm cục bộ (có thể thay thế trực tiếp)
├── types/index.ts             # Khai báo TypeScript cho các Content Model
├── .env.example               # Mẫu biến môi trường Contentful
├── firebase.json              # Cấu hình Firebase Hosting (.output/public)
├── .firebaserc                # Điền Firebase Project ID của bạn
└── nuxt.config.ts             # Cấu hình Nuxt SSG + Tailwind + Prerender
```

---

## 2. Chạy thử ngay tại máy (không cần Contentful key)

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`. Khi chưa có `.env`, website tự động lấy dữ liệu từ `data/fallbackData.ts` mà không báo lỗi.

> **Tự sửa nội dung nhanh:** Chỉnh trực tiếp file `data/fallbackData.ts` để đổi tên công ty, MST, hotline, địa chỉ, chi nhánh, danh mục, sản phẩm, giá bán (`price: null` sẽ hiển thị nút `"Liên Hệ"`).

---

## 3. Hướng dẫn tạo Content Model trên Contentful CMS

1. Tạo tài khoản miễn phí tại [contentful.com](https://www.contentful.com/) và tạo 1 Space mới.
2. Vào **Content model** → tạo 3 model sau (giữ đúng **API Identifier**):

### Model 1: `category` (Danh mục sản phẩm)
| Field ID | Type | Ghi chú |
|---|---|---|
| `name` | Short text | Tên danh mục (VD: Cân bàn điện tử) |
| `slug` | Short text | Đường dẫn duy nhất (VD: `can-ban-dien-tu`) |
| `description` | Long text | Mô tả ngắn |
| `image` | Media (Single) | Ảnh đại diện danh mục |
| `order` | Integer | Thứ tự hiển thị |
| `featured` | Boolean | Hiện ở trang chủ |
| `badge` | Short text | Nhãn phụ (tùy chọn, VD: `Bán chạy`) |

### Model 2: `product` (Sản phẩm)
| Field ID | Type | Ghi chú |
|---|---|---|
| `name` | Short text | Tên sản phẩm |
| `slug` | Short text | Đường dẫn duy nhất |
| `sku` | Short text | Mã hàng (tùy chọn) |
| `images` | Media (Many) | Danh sách hình ảnh sản phẩm |
| `price` | Integer | Giá bán (VND). Để trống sẽ hiển thị `Liên Hệ` |
| `originalPrice` | Integer | Giá gốc gạch ngang (tùy chọn) |
| `capacityLabel` | Short text | Nhãn mức cân (VD: `30kg - 300kg`) |
| `capacityGroup` | Short text | `Dưới 30kg`, `30kg - 150kg`, `150kg - 500kg`, `500kg - 5 tấn`, `Trên 5 tấn` |
| `category` | Reference | Liên kết tới 1 entry `category` |
| `brand` | Short text | Thương hiệu (VD: `CAS`, `OHAUS`, `YAOHUA`) |
| `origin` | Short text | Xuất xứ |
| `shortDescription` | Long text | Mô tả ngắn |
| `description` | Long text | Mô tả chi tiết |
| `specs` | JSON object hoặc Long text | Mảng `[{ "label": "...", "value": "..." }]` hoặc từng dòng `Tên: Giá trị` |
| `features` | Short text (List) | Danh sách ưu điểm nổi bật |
| `isBestSeller` | Boolean | Đánh dấu sản phẩm bán chạy |
| `isNew` | Boolean | Đánh dấu sản phẩm mới |
| `warrantyMonths` | Integer | Số tháng bảo hành (VD: `12`, `18`, `24`) |
| `inStock` | Boolean | Còn hàng |

### Model 3: `siteSettings` (Cấu hình chung)
| Field ID | Type | Ghi chú |
|---|---|---|
| `companyName` | Short text | Tên đầy đủ công ty |
| `shortName` | Short text | Tên hiển thị trên logo |
| `slogan` | Short text | Slogan |
| `taxCode` | Short text | Mã số thuế |
| `hotline` | Short text | Hotline chính |
| `hotlineSecondary` | Short text | Hotline phụ |
| `zaloPhone` | Short text | Số Zalo (chỉ gồm chữ số) |
| `email` | Short text | Email liên hệ |
| `workingHours` | Short text | Giờ làm việc |
| `address` | Short text | Địa chỉ trụ sở |
| `branches` | JSON object | Danh sách chi nhánh |
| `banners` | JSON object | Danh sách hero banner |
| `brands` | JSON object | Danh sách thương hiệu |
| `policies` | JSON object | Danh sách chính sách hỗ trợ |

3. Lấy API key: **Settings → API keys → Add API key**, copy `Space ID` và `Content Delivery API - access token`.
4. Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Điền `CONTENTFUL_SPACE_ID` và `CONTENTFUL_ACCESS_TOKEN` vào `.env`.

> **Lưu ý:** Nếu thêm sản phẩm/danh mục mới trên Contentful, chạy lại `npm run generate` (hoặc cấu hình webhook GitHub Actions) để xuất HTML tĩnh cho toàn bộ đường dẫn mới.

---

## 4. Build tĩnh (SSG) & Deploy lên Firebase Hosting

### Bước 1: Build file tĩnh
```bash
npm run generate
```
Toàn bộ website tĩnh sẽ được xuất ra thư mục `.output/public`.

### Bước 2: Cài Firebase CLI & đăng nhập (1 lần duy nhất)
```bash
npm install -g firebase-tools
firebase login
```

### Bước 3: Điền Firebase Project ID
Mở file `.firebaserc` và điền ID project Firebase của bạn:
```json
{
  "projects": {
    "default": "ten-project-firebase-cua-ban"
  }
}
```

### Bước 4: Deploy
```bash
npm run deploy
```
*(hoặc chạy riêng `firebase deploy --only hosting` sau khi đã chạy `npm run generate`).*

`firebase.json` đã được cấu hình sẵn:
- `"public": ".output/public"`
- `"cleanUrls": true`
- Header cache tối ưu cho ảnh và assets trong `_nuxt/**`.
