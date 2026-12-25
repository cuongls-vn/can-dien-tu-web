import type { Category, Product, SiteSettings } from '~/types'

/**
 * DỮ LIỆU DỰ PHÒNG (FALLBACK DATA)
 * --------------------------------------------------------------------------
 * Bạn có thể chỉnh sửa trực tiếp file này để đổi thông tin công ty, danh mục,
 * sản phẩm, giá bán, số điện thoại, banner... khi chưa kết nối Contentful CMS.
 *
 * Mẹo:
 * - Đặt `price: null` để hiển thị nút "Liên Hệ" thay vì giá tiền.
 * - Đặt `isBestSeller: true` để sản phẩm xuất hiện ở mục "Sản phẩm bán chạy" trên Trang chủ.
 * - Thay ảnh bằng file mới trong thư mục `public/images/` hoặc URL ảnh online.
 */

export const CAPACITY_GROUPS = [
  'Dưới 30kg',
  '30kg - 150kg',
  '150kg - 500kg',
  '500kg - 5 tấn',
  'Trên 5 tấn'
] as const

export const fallbackSiteSettings: SiteSettings = {
  companyName: 'CÔNG TY TNHH THIẾT BỊ CÂN ĐIỆN TỬ VIỆT PHÁT',
  shortName: 'Cân Điện Tử Việt Phát',
  slogan: 'Chính Xác Từng Gram — Bền Bỉ Theo Năm Tháng',
  taxCode: '0316XXXXXX (Cập nhật mã số thuế của bạn)',
  licenseNote: 'Giấy phép ĐKKD do Sở Kế hoạch & Đầu tư TP.HCM cấp',
  hotline: '0901 234 567',
  hotlineSecondary: '0909 876 543',
  zaloPhone: '0901234567',
  email: 'lienhe@candientuvietphat.vn',
  website: 'candientuvietphat.vn',
  workingHours: 'T2 - T7: 07:30 - 18:00 (Hỗ trợ kỹ thuật 24/7)',
  address: '123 Đường Quốc Lộ 1A, P. Bình Hưng Hòa, Q. Bình Tân, TP. Hồ Chí Minh',
  branches: [
    {
      name: 'Trụ sở chính — TP. Hồ Chí Minh',
      address: '123 Đường Quốc Lộ 1A, P. Bình Hưng Hòa, Q. Bình Tân, TP.HCM',
      phone: '0901 234 567',
      hours: '07:30 - 18:00 (Thứ 2 - Thứ 7)'
    },
    {
      name: 'Chi nhánh Bình Dương',
      address: 'Số 45 Đại lộ Bình Dương, P. Thuận Giao, TP. Thuận An, Bình Dương',
      phone: '0909 876 543',
      hours: '07:30 - 17:30 (Thứ 2 - Thứ 7)'
    },
    {
      name: 'Chi nhánh Đồng Nai',
      address: 'KCN Biên Hòa 2, Đường số 3, P. Long Bình, TP. Biên Hòa, Đồng Nai',
      phone: '0901 234 567',
      hours: '08:00 - 17:30 (Thứ 2 - Thứ 7)'
    }
  ],
  banners: [
    {
      id: 'banner-1',
      badge: 'Nhà phân phối cân điện tử chính hãng',
      title: 'Giải Pháp Cân Điện Tử',
      highlight: 'Công Nghiệp & Thương Mại',
      subtitle:
        'Cung cấp đầy đủ cân bàn, cân sàn, cân xe tải, cân treo, cân tính tiền và cân phân tích. Cam kết hàng chính hãng, kiểm định nhanh, bảo hành từ 12–24 tháng tận nơi.',
      image: '/images/cat-can-xe-tai.jpg',
      ctaText: 'Xem tất cả sản phẩm',
      ctaLink: '/san-pham',
      secondaryCtaText: 'Dịch vụ sửa cân 24/7',
      secondaryCtaLink: '/dich-vu'
    },
    {
      id: 'banner-2',
      badge: 'Hỗ trợ khảo sát & lắp đặt toàn quốc',
      title: 'Cân Xe Tải & Cân Sàn',
      highlight: 'Tải Trọng 1 Tấn – 120 Tấn',
      subtitle:
        'Kết cấu thép dầm chữ I chịu lực cao, loadcell Keli / Zemic chính hãng, tích hợp phần mềm quản lý phiếu cân và xuất báo cáo Excel chuyên nghiệp.',
      image: '/images/cat-can-san.jpg',
      ctaText: 'Xem cân xe tải',
      ctaLink: '/danh-muc/can-xe-tai',
      secondaryCtaText: 'Nhận báo giá ngay',
      secondaryCtaLink: '/lien-he'
    }
  ],
  serviceCommitments: [
    {
      id: 'fast',
      title: 'Mua bán nhanh chóng',
      description: 'Tư vấn/hướng dẫn chọn đúng mức cân, báo giá minh bạch trong 5 phút qua Hotline & Zalo.',
      icon: 'bolt'
    },
    {
      id: 'price',
      title: 'Cân điện tử giá tốt',
      description: 'Nhập khẩu trực tiếp từ hãng, chiết khấu hấp dẫn cho đại lý & dự án nhà xưởng.',
      icon: 'tag'
    },
    {
      id: 'delivery',
      title: 'Giao hàng tận nơi 24/7',
      description: 'Giao nhanh nội thành 2–4 giờ, hỗ trợ lắp đặt, hiệu chuẩn và hướng dẫn vận hành.',
      icon: 'truck'
    },
    {
      id: 'warranty',
      title: 'Bảo hành > 12 tháng',
      description: 'Bảo hành chính hãng 12–24 tháng, linh kiện thay thế luôn sẵn kho 100%.',
      icon: 'shield'
    }
  ],
  brands: [
    { name: 'CAS', slug: 'CAS', country: 'Hàn Quốc', tagline: 'Cân công nghiệp & siêu thị' },
    { name: 'OHAUS', slug: 'OHAUS', country: 'Mỹ', tagline: 'Cân phân tích & kỹ thuật' },
    { name: 'YAOHUA', slug: 'YAOHUA', country: 'Đài Loan', tagline: 'Đầu cân A12E / A9 / XK3190' },
    { name: 'KELI', slug: 'KELI', country: 'Trung Quốc', tagline: 'Loadcell & cảm biến lực' },
    { name: 'ZEMIC', slug: 'ZEMIC', country: 'Hà Lan', tagline: 'Loadcell chuẩn quốc tế OIML' },
    { name: 'SHINKO', slug: 'SHINKO', country: 'Nhật Bản', tagline: 'Cân phòng thí nghiệm cao cấp' },
    { name: 'DI', slug: 'DI', country: 'Đài Loan', tagline: 'Cân thủy sản chống nước IP68' },
    { name: 'JADEVER', slug: 'JADEVER', country: 'Đài Loan', tagline: 'Cân bàn & cân tính tiền' }
  ],
  policies: [
    {
      title: 'Chính sách bảo hành & đổi trả',
      slug: 'bao-hanh',
      summary: 'Bảo hành chính hãng 12–24 tháng, 1 đổi 1 trong 7 ngày nếu lỗi nhà sản xuất.'
    },
    {
      title: 'Chính sách giao hàng & lắp đặt',
      slug: 'giao-hang',
      summary: 'Giao hàng tận nơi toàn quốc, miễn phí lắp đặt & hiệu chuẩn khu vực TP.HCM.'
    },
    {
      title: 'Chính sách kiểm định & hiệu chuẩn',
      slug: 'kiem-dinh',
      summary: 'Hỗ trợ đăng ký tem kiểm định đo lường hợp chuẩn cho doanh nghiệp và nhà máy.'
    },
    {
      title: 'Chính sách thanh toán',
      slug: 'thanh-toan',
      summary: 'Thanh toán tiền mặt, chuyển khoản ngân hàng hoặc xuất hóa đơn VAT đầy đủ.'
    }
  ],
  socialLinks: {
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    zalo: 'https://zalo.me/0901234567'
  }
}

export const fallbackCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Cân bàn điện tử',
    slug: 'can-ban-dien-tu',
    description: 'Cân bàn đứng từ 30kg đến 500kg, khung thép hoặc inox chống gỉ, bền bỉ cho kho xưởng và đóng gói.',
    image: '/images/cat-can-ban.jpg',
    order: 1,
    featured: true,
    badge: 'Bán chạy'
  },
  {
    id: 'cat-2',
    name: 'Cân sàn điện tử',
    slug: 'can-san-dien-tu',
    description: 'Cân sàn tải trọng 500kg đến 10 tấn, mặt gân chống trượt, phù hợp cân pallet và hàng hóa công nghiệp nặng.',
    image: '/images/cat-can-san.jpg',
    order: 2,
    featured: true,
    badge: 'Công nghiệp'
  },
  {
    id: 'cat-3',
    name: 'Cân xe tải',
    slug: 'can-xe-tai',
    description: 'Trạm cân ô tô, xe tải 20 tấn – 120 tấn kiểu nổi hoặc chìm, tích hợp phần mềm quản lý phiếu cân.',
    image: '/images/cat-can-xe-tai.jpg',
    order: 3,
    featured: true,
    badge: 'Dự án'
  },
  {
    id: 'cat-4',
    name: 'Cân treo điện tử',
    slug: 'can-treo-dien-tu',
    description: 'Cân móc cẩu 500kg – 30 tấn có điều khiển từ xa, LED đỏ siêu sáng cho xưởng thép và cảng biển.',
    image: '/images/cat-can-treo.jpg',
    order: 4,
    featured: true
  },
  {
    id: 'cat-5',
    name: 'Cân tính tiền',
    slug: 'can-tinh-tien',
    description: 'Cân bán lẻ, cân siêu thị in bill/mã vạch, cộng dồn giá nhanh chóng cho cửa hàng thực phẩm và chợ.',
    image: '/images/cat-can-tinh-tien.jpg',
    order: 5,
    featured: true,
    badge: 'Phổ thông'
  },
  {
    id: 'cat-6',
    name: 'Cân phân tích',
    slug: 'can-phan-tich',
    description: 'Cân độ chính xác cao 0.01g – 0.0001g có lồng chắn gió, dùng cho phòng thí nghiệm, dược phẩm và tiệm vàng.',
    image: '/images/cat-can-phan-tich.jpg',
    order: 6,
    featured: true
  },
  {
    id: 'cat-7',
    name: 'Cân thủy sản chống nước',
    slug: 'can-thuy-san',
    description: 'Cân inox 304 chuẩn kháng nước IP68, hoạt động ổn định trong môi trường ẩm ướt, kho lạnh, chế biến thực phẩm.',
    image: '/images/cat-can-ban.jpg',
    order: 7,
    featured: false
  },
  {
    id: 'cat-8',
    name: 'Phụ kiện & Loadcell',
    slug: 'phu-kien-loadcell',
    description: 'Đầu cân điện tử (Indicator), cảm biến lực (Loadcell), hộp nối tín hiệu, pin sạc và quả cân chuẩn kiểm định.',
    image: '/images/service-repair.svg',
    order: 8,
    featured: false
  }
]

export const fallbackProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Cân Bàn Điện Tử Yaohua A12E (30kg - 300kg)',
    slug: 'can-ban-dien-tu-yaohua-a12e',
    sku: 'CB-A12E-300',
    images: ['/images/cat-can-ban.jpg'],
    price: 2650000,
    originalPrice: 3100000,
    capacityLabel: '30kg / 60kg / 150kg / 300kg',
    capacityGroup: '150kg - 500kg',
    categorySlug: 'can-ban-dien-tu',
    categoryName: 'Cân bàn điện tử',
    brand: 'YAOHUA',
    origin: 'Đài Loan',
    shortDescription: 'Cân bàn quốc dân cho kho xưởng, khung thép sơn tĩnh điện, mặt bàn inox 304, pin sạc dùng liên tục 72 giờ.',
    description:
      'Cân bàn điện tử Yaohua A12E là dòng cân bán chạy nhất nhờ độ bền cao, dễ vận hành và chi phí đầu tư tối ưu. Bộ chỉ thị A12E tích hợp màn hình LCD đèn nền xanh dịu mắt, chống nhiễu tốt, tự động về 0 và chế độ tiết kiệm pin thông minh. Phù hợp cân hàng đóng bao, nông sản, bưu kiện chuyển phát nhanh và xưởng sản xuất.',
    specs: [
      { label: 'Mức cân tối đa', value: '30kg / 60kg / 100kg / 150kg / 300kg' },
      { label: 'Bước nhảy (d)', value: '5g / 10g / 20g / 50g' },
      { label: 'Kích thước bàn cân', value: '40x50cm hoặc 50x60cm (tùy chọn)' },
      { label: 'Chất liệu mặt cân', value: 'Inox 304 dày 1.2mm chống gỉ' },
      { label: 'Bộ chỉ thị (Đầu cân)', value: 'Yaohua XK3190-A12E chính hãng' },
      { label: 'Nguồn điện', value: 'Pin sạc 6V/4.5Ah & Adapter 220V' },
      { label: 'Cổng kết nối', value: 'RS232 (kết nối máy tính, máy in)' },
      { label: 'Bảo hành', value: '18 tháng tận nơi' }
    ],
    features: [
      'Khung thép hộp sơn tĩnh điện chịu lực va đập tốt',
      'Màn hình LCD chữ lớn dễ đọc trong nhà xưởng',
      'Chức năng trừ bì (Tare), cộng dồn, cân kiểm tra trọng lượng',
      'Dễ dàng hiệu chuẩn và thay thế linh kiện'
    ],
    isBestSeller: true,
    isNew: false,
    warrantyMonths: 18,
    inStock: true
  },
  {
    id: 'prod-2',
    name: 'Cân Bàn Điện Tử Inox 304 Chống Nước DI-166SS',
    slug: 'can-ban-dien-tu-inox-di-166ss',
    sku: 'CB-DI166SS',
    images: ['/images/cat-can-ban.jpg'],
    price: 4950000,
    originalPrice: 5400000,
    capacityLabel: '60kg / 100kg / 150kg',
    capacityGroup: '30kg - 150kg',
    categorySlug: 'can-thuy-san',
    categoryName: 'Cân thủy sản chống nước',
    brand: 'DI',
    origin: 'Đài Loan',
    shortDescription: 'Toàn bộ khung, trụ và đầu cân bằng Inox 304 chuẩn kháng nước IP68, chuyên dùng cho ngành thủy sản và thực phẩm.',
    description:
      'Cân bàn điện tử DI-166SS được thiết kế chuyên biệt cho môi trường độ ẩm cao, thường xuyên xịt rửa bằng nước hoặc hơi muối. Mạch điện tử phủ keo chống ẩm, loadcell inox hàn kín chuẩn IP68 giúp cân vận hành chính xác dài lâu trong nhà máy thủy sản, lò mổ và kho lạnh.',
    specs: [
      { label: 'Mức cân tối đa', value: '60kg / 100kg / 150kg' },
      { label: 'Bước nhảy (d)', value: '10g / 20g / 50g' },
      { label: 'Cấp bảo vệ', value: 'Chuẩn chống nước & bụi IP68' },
      { label: 'Kích thước bàn cân', value: '40x50cm' },
      { label: 'Màn hình hiển thị', value: 'LED đỏ siêu sáng chống chói' },
      { label: 'Chất liệu khung', value: '100% Inox 304 cao cấp' }
    ],
    features: [
      'Rửa trôi trực tiếp bằng vòi nước áp lực thấp',
      'Bàn phím cảm ứng mềm kín nước',
      'Tốc độ ổn định số cực nhanh dưới 1 giây',
      'Pin sạc bên trong kín khí an toàn'
    ],
    isBestSeller: true,
    isNew: true,
    warrantyMonths: 18,
    inStock: true
  },
  {
    id: 'prod-3',
    name: 'Cân Sàn Điện Tử Công Nghiệp 1.2m x 1.2m Keli T7E',
    slug: 'can-san-dien-tu-keli-t7e-1m2',
    sku: 'CS-T7E-2T',
    images: ['/images/cat-can-san.jpg'],
    price: 8900000,
    originalPrice: 9800000,
    capacityLabel: '1 tấn / 2 tấn / 3 tấn',
    capacityGroup: '500kg - 5 tấn',
    categorySlug: 'can-san-dien-tu',
    categoryName: 'Cân sàn điện tử',
    brand: 'KELI',
    origin: 'Chính hãng',
    shortDescription: 'Sàn thép gân chống trượt dày 5mm, sử dụng 4 loadcell Keli SQB chính xác cao, đầu cân T7E LED đỏ rõ nét.',
    description:
      'Cân sàn điện tử Keli T7E kích thước 1.2m x 1.2m là lựa chọn lý tưởng cho kho vận, logistics, xưởng cơ khí và sản xuất bao bì. Mặt sàn thép gân chịu tải trọng vượt mức an toàn 150%, dây tín hiệu bọc lưới chống chuột cắn và có thể kết nối trực tiếp với máy in phiếu cân.',
    specs: [
      { label: 'Mức cân tối đa', value: '1 tấn / 2 tấn / 3 tấn' },
      { label: 'Kích thước sàn', value: '1.2m x 1.2m x 0.1m' },
      { label: 'Bước nhảy (d)', value: '0.2kg / 0.5kg / 1kg' },
      { label: 'Cảm biến lực (Loadcell)', value: '4 x Keli SQB chuẩn OIML' },
      { label: 'Đầu cân (Indicator)', value: 'Keli XK3118-T7E LED đỏ' },
      { label: 'Kết cấu sàn', value: 'Thép gân dày 5mm sơn tĩnh điện 2 lớp' },
      { label: 'Bảo hành', value: '24 tháng' }
    ],
    features: [
      '4 chân đế xoay tự cân bằng, điều chỉnh độ cao linh hoạt',
      'Kèm dốc lên xuống cho xe nâng tay (tùy chọn)',
      'Dây tín hiệu dài 5m bọc giáp inox chống nhiễu & chuột cắn',
      'Hỗ trợ lắp âm sàn hoặc đặt nổi'
    ],
    isBestSeller: true,
    warrantyMonths: 24,
    inStock: true
  },
  {
    id: 'prod-4',
    name: 'Cân Sàn Điện Tử Zemic 1.5m x 1.5m (5 Tấn)',
    slug: 'can-san-dien-tu-zemic-5-tan',
    sku: 'CS-ZEMIC-5T',
    images: ['/images/cat-can-san.jpg'],
    price: null,
    priceLabel: 'Liên Hệ',
    capacityLabel: '3 tấn / 5 tấn / 10 tấn',
    capacityGroup: '500kg - 5 tấn',
    categorySlug: 'can-san-dien-tu',
    categoryName: 'Cân sàn điện tử',
    brand: 'ZEMIC',
    origin: 'Hà Lan / Chính hãng',
    shortDescription: 'Cân sàn tải trọng lớn dùng loadcell Zemic H8C chuẩn châu Âu OIML C3, đáp ứng cân thép cuộn và kiện hàng nặng.',
    description:
      'Được gia công dầm thép U/I dày chắc chắn, cân sàn điện tử Zemic 5 tấn đáp ứng cường độ hoạt động liên tục 24/24 tại các nhà máy lớn. Hệ thống loadcell Zemic H8C đạt chuẩn OIML C3 cho độ lặp lại và ổn định vượt trội.',
    specs: [
      { label: 'Mức cân tối đa', value: '5 tấn (tùy chọn 3T / 10T)' },
      { label: 'Kích thước sàn', value: '1.5m x 1.5m (hoặc theo yêu cầu)' },
      { label: 'Loadcell', value: '4 x Zemic H8C IP67 chuẩn OIML' },
      { label: 'Hộp nối tín hiệu', value: 'Inox 304 chống nước IP65' },
      { label: 'Cổng giao tiếp', value: 'RS232 xuất dữ liệu phần mềm ERP' }
    ],
    features: [
      'Gia công khung dầm theo kích thước thực tế của nhà xưởng',
      'Miễn phí kiểm định lần đầu khi ký hợp đồng dự án',
      'Sơn epoxy công nghiệp 2 thành phần chống ăn mòn'
    ],
    isBestSeller: false,
    warrantyMonths: 24,
    inStock: true
  },
  {
    id: 'prod-5',
    name: 'Trạm Cân Xe Tải Điện Tử 60 Tấn (3m x 12m)',
    slug: 'tram-can-xe-tai-60-tan',
    sku: 'CXT-60T-12M',
    images: ['/images/cat-can-xe-tai.jpg'],
    price: null,
    priceLabel: 'Liên Hệ',
    capacityLabel: '40 tấn / 60 tấn / 80 tấn',
    capacityGroup: 'Trên 5 tấn',
    categorySlug: 'can-xe-tai',
    categoryName: 'Cân xe tải',
    brand: 'KELI',
    origin: 'Lắp đặt tại Việt Nam',
    shortDescription: 'Trạm cân ô tô 60 tấn kết cấu dầm chữ I300 siêu bền, bộ loadcell kỹ thuật số chống gian lận, kèm phần mềm in phiếu.',
    description:
      'Trạm cân xe tải điện tử 60 tấn (kích thước bàn cân 3m x 12m) được thiết kế theo tiêu chuẩn công nghiệp nặng, sử dụng hệ thống loadcell Digital QS-D chống sét lan truyền và chống nhiễu cực tốt. Bàn giao trọn gói bao gồm thiết kế bản vẽ móng, thi công cơ khí, lắp đặt điện tử, phần mềm quản lý cân và kiểm định nhà nước.',
    specs: [
      { label: 'Mức cân tối đa', value: '60 tấn (tùy chọn 80T / 100T / 120T)' },
      { label: 'Kích thước bàn cân', value: '3m x 12m (hoặc 3m x 16m / 18m)' },
      { label: 'Cấp chính xác', value: 'Cấp III theo TCVN 4988-89' },
      { label: 'Kết cấu bàn cân', value: 'Thép chữ I300, tôn mặt dày 10mm' },
      { label: 'Cảm biến lực', value: '6–8 Loadcell Digital Keli QS-D 30T' },
      { label: 'Phần mềm quản lý', value: 'Tiếng Việt, lưu biển số, xuất Excel' },
      { label: 'Bảo hành', value: '24 tháng thiết bị, 5 năm kết cấu' }
    ],
    features: [
      'Khảo sát mặt bằng & lên bản vẽ móng hoàn toàn miễn phí',
      'Hệ thống chống sét lan truyền 2 tầng bảo vệ thiết bị',
      'Tích hợp camera nhận diện biển số & barrier tự động (tùy chọn)',
      'Hỗ trợ bảo trì định kỳ 6 tháng/lần'
    ],
    isBestSeller: true,
    warrantyMonths: 24,
    inStock: true
  },
  {
    id: 'prod-6',
    name: 'Trạm Cân Ô Tô Điện Tử 80 Tấn Kiểu Nổi (3m x 18m)',
    slug: 'tram-can-o-to-80-tan-kieu-noi',
    sku: 'CXT-80T-18M',
    images: ['/images/cat-can-xe-tai.jpg'],
    price: null,
    priceLabel: 'Liên Hệ',
    capacityLabel: '80 tấn - 100 tấn',
    capacityGroup: 'Trên 5 tấn',
    categorySlug: 'can-xe-tai',
    categoryName: 'Cân xe tải',
    brand: 'ZEMIC',
    origin: 'Nhập khẩu đồng bộ',
    shortDescription: 'Giải pháp trạm cân container chuyên nghiệp cho bến bãi, nhà máy vật liệu xây dựng, trạm trộn bê tông.',
    description:
      'Trạm cân 80 tấn 3m x 18m chuyên dùng cho xe đầu kéo container, xe ben tải trọng lớn. Thiết kế kiểu nổi dễ thoát nước, thuận tiện bảo trì và vệ sinh gầm cân. Trang bị loadcell Zemic kỹ thuật số cùng đầu cân D2008FA chuẩn xác.',
    specs: [
      { label: 'Mức cân tối đa', value: '80 tấn / 100 tấn' },
      { label: 'Kích thước', value: '3m x 18m (3 module thép)' },
      { label: 'Bước nhảy (d)', value: '10kg' },
      { label: 'Loadcell', value: '8 x Zemic HM9B Digital' },
      { label: 'Đầu cân', value: 'Yaohua XK3190-D2008FA' }
    ],
    features: [
      'Phù hợp mọi loại xe đầu kéo rơ-moóc dài',
      'Không bị ngập nước vào mùa mưa',
      'Kiểm định nhà nước đầy đủ trước khi bàn giao'
    ],
    isBestSeller: false,
    warrantyMonths: 24,
    inStock: true
  },
  {
    id: 'prod-7',
    name: 'Cân Treo Điện Tử OCS-XZ 3 Tấn / 5 Tấn',
    slug: 'can-treo-dien-tu-ocs-xz-5-tan',
    sku: 'CT-OCS-5T',
    images: ['/images/cat-can-treo.jpg'],
    price: 4250000,
    originalPrice: 4800000,
    capacityLabel: '1 tấn / 2 tấn / 3 tấn / 5 tấn',
    capacityGroup: '500kg - 5 tấn',
    categorySlug: 'can-treo-dien-tu',
    categoryName: 'Cân treo điện tử',
    brand: 'KELI',
    origin: 'Chính hãng',
    shortDescription: 'Cân móc cẩu vỏ hợp kim nhôm đúc sơn tĩnh điện màu cam nổi bật, móc xoay 360°, kèm remote điều khiển từ xa.',
    description:
      'Cân treo điện tử OCS-XZ được thiết kế chuyên dụng cho các xưởng sắt thép, cơ khí chế tạo, kho gỗ và bến cảng. Màn hình LED đỏ chữ cao 35mm dễ quan sát từ xa tới 20m, móc cẩu thép hợp kim đúc có chốt khóa an toàn tuyệt đối.',
    specs: [
      { label: 'Mức cân tối đa', value: '1T / 2T / 3T / 5T' },
      { label: 'Bước nhảy (d)', value: '0.5kg / 1kg / 2kg' },
      { label: 'Chất liệu vỏ', value: 'Hợp kim nhôm đúc chịu va đập' },
      { label: 'Móc treo', value: 'Thép chịu lực chuẩn an toàn 150%' },
      { label: 'Điều khiển từ xa', value: 'Remote hồng ngoại tầm xa 15–20m' },
      { label: 'Pin sạc', value: 'Dùng liên tục 60–80 giờ/lần sạc' }
    ],
    features: [
      'Chốt khóa an toàn chống tuột cáp cẩu',
      'Chức năng giữ số (Hold) khi hàng hóa đang đung đưa',
      'Cảnh báo quá tải rõ ràng bằng âm thanh và LED'
    ],
    isBestSeller: true,
    warrantyMonths: 12,
    inStock: true
  },
  {
    id: 'prod-8',
    name: 'Cân Treo Điện Tử Công Nghiệp Caston II (10 Tấn)',
    slug: 'can-treo-dien-tu-caston-ii-10-tan',
    sku: 'CT-CAS-10T',
    images: ['/images/cat-can-treo.jpg'],
    price: null,
    priceLabel: 'Liên Hệ',
    capacityLabel: '5 tấn / 10 tấn / 15 tấn',
    capacityGroup: 'Trên 5 tấn',
    categorySlug: 'can-treo-dien-tu',
    categoryName: 'Cân treo điện tử',
    brand: 'CAS',
    origin: 'Hàn Quốc',
    shortDescription: 'Dòng cân móc cẩu cao cấp thương hiệu CAS Hàn Quốc, khả năng chống rung lắc và chịu nhiệt môi trường lò thép.',
    description:
      'CAS Caston II là dòng cân treo hạng nặng đạt chuẩn công nghiệp Hàn Quốc, được các nhà máy đóng tàu, thép cuộn và luyện kim tin dùng. Thiết kế kín bụi IP65 và mạch ổn định số chống rung chuyên sâu.',
    specs: [
      { label: 'Mức cân tối đa', value: '10 tấn (tùy chọn 5T / 15T / 20T)' },
      { label: 'Bước nhảy (d)', value: '5kg' },
      { label: 'Cấp bảo vệ', value: 'IP65 chống bụi và tia nước' },
      { label: 'Màn hình', value: 'LED đỏ 38mm siêu sáng' },
      { label: 'Phụ kiện kèm theo', value: '2 pin sạc, bộ sạc rời, remote' }
    ],
    features: [
      'Thương hiệu CAS Hàn Quốc uy tín toàn cầu',
      'Chống chịu nhiệt và va đập cường độ cao',
      'Có pin dự phòng dễ tháo lắp thay nóng'
    ],
    isBestSeller: false,
    warrantyMonths: 18,
    inStock: true
  },
  {
    id: 'prod-9',
    name: 'Cân Điện Tử Tính Tiền UPA-Q 30kg',
    slug: 'can-dien-tu-tinh-tien-upa-q-30kg',
    sku: 'CTT-UPAQ-30',
    images: ['/images/cat-can-tinh-tien.jpg'],
    price: 950000,
    originalPrice: 1250000,
    capacityLabel: '15kg / 30kg',
    capacityGroup: 'Dưới 30kg',
    categorySlug: 'can-tinh-tien',
    categoryName: 'Cân tính tiền',
    brand: 'JADEVER',
    origin: 'Đài Loan',
    shortDescription: 'Cân bán hàng 2 mặt màn hình (người bán & người mua), tính tiền tự động, cộng dồn nhiều món nhanh gọn.',
    description:
      'Cân tính tiền UPA-Q 30kg là trợ thủ đắc lực cho cửa hàng trái cây, thịt cá, tạp hóa, siêu thị mini. Màn hình 3 ô riêng biệt (Trọng lượng – Đơn giá – Thành tiền) hiển thị đồng thời ở cả mặt trước và mặt sau giúp giao dịch minh bạch, tạo niềm tin cho khách hàng.',
    specs: [
      { label: 'Mức cân tối đa', value: '30kg (bước nhảy 5g)' },
      { label: 'Kích thước đĩa cân', value: '23cm x 34cm Inox chống gỉ' },
      { label: 'Màn hình', value: '2 mặt LCD / LED đèn nền xanh' },
      { label: 'Bộ nhớ mã hàng', value: 'Lưu nhanh 5 phím nhớ giá nóng' },
      { label: 'Thời gian dùng pin', value: 'Lên đến 80 giờ liên tục' }
    ],
    features: [
      'Bàn phím chống nước, chữ số rõ ràng dễ bấm',
      'Chức năng tính tiền thừa trả khách',
      'Tự động về chế độ chờ tiết kiệm pin'
    ],
    isBestSeller: true,
    warrantyMonths: 12,
    inStock: true
  },
  {
    id: 'prod-10',
    name: 'Cân Siêu Thị In Mã Vạch CAS CL5200',
    slug: 'can-sieu-thi-in-ma-vach-cas-cl5200',
    sku: 'CTT-CL5200',
    images: ['/images/cat-can-tinh-tien.jpg'],
    price: 11800000,
    originalPrice: 13200000,
    capacityLabel: '15kg / 30kg',
    capacityGroup: 'Dưới 30kg',
    categorySlug: 'can-tinh-tien',
    categoryName: 'Cân tính tiền',
    brand: 'CAS',
    origin: 'Hàn Quốc',
    shortDescription: 'Lưu trữ 10.000 mã hàng PLU, in tem nhãn mã vạch tự động, kết nối LAN đồng bộ phần mềm bán hàng POS.',
    description:
      'CAS CL5200 là dòng cân in tem mã vạch chuyên nghiệp xuất hiện rộng rãi tại các chuỗi siêu thị, cửa hàng thực phẩm sạch và nông sản xuất khẩu. Đầu in nhiệt tốc độ cao, dễ dàng thay cuộn giấy dạng hộp rút chỉ trong 5 giây.',
    specs: [
      { label: 'Mức cân tối đa', value: '15kg (d=2g/5g) hoặc 30kg' },
      { label: 'Bộ nhớ PLU', value: '10.000 mã hàng, 72 phím tắt nhanh' },
      { label: 'Tốc độ in', value: '100 mm/giây (in nhiệt trực tiếp)' },
      { label: 'Kết nối', value: 'TCP/IP (LAN), RS232, USB' },
      { label: 'Nguồn điện', value: 'AC 220V/50Hz' }
    ],
    features: [
      'Thiết kế tem nhãn tùy biến theo thương hiệu cửa hàng',
      'Đồng bộ giá tức thì từ máy chủ qua mạng LAN',
      'Tương thích hầu hết phần mềm POS tại Việt Nam'
    ],
    isBestSeller: false,
    isNew: true,
    warrantyMonths: 12,
    inStock: true
  },
  {
    id: 'prod-11',
    name: 'Cân Phân Tích Phòng Thí Nghiệm Ohaus Pioneer PX224',
    slug: 'can-phan-tich-ohaus-pioneer-px224',
    sku: 'CPT-PX224',
    images: ['/images/cat-can-phan-tich.jpg'],
    price: null,
    priceLabel: 'Liên Hệ',
    capacityLabel: '220g (0.0001g)',
    capacityGroup: 'Dưới 30kg',
    categorySlug: 'can-phan-tich',
    categoryName: 'Cân phân tích',
    brand: 'OHAUS',
    origin: 'Mỹ (Lắp ráp theo chuẩn US)',
    shortDescription: 'Độ chia siêu nhỏ 0.1mg (4 số lẻ), lồng kính chắn gió 3 cửa trượt mượt mà, hiệu chuẩn nội tự động InCal.',
    description:
      'Ohaus Pioneer PX224 kết hợp hoàn hảo giữa độ chính xác vượt trội trong phòng thí nghiệm và giao diện thân thiện dễ sử dụng. Màn hình 2 dòng LCD sắc nét, thanh khử tĩnh điện tích hợp giúp cân mẫu bột, hóa chất, dược liệu cực kỳ ổn định.',
    specs: [
      { label: 'Mức cân tối đa', value: '220g' },
      { label: 'Độ đọc (d)', value: '0.0001g (0.1mg)' },
      { label: 'Đường kính đĩa cân', value: 'Ø 90mm Inox 304' },
      { label: 'Hiệu chuẩn', value: 'Hiệu chuẩn nội tự động (InCal)' },
      { label: 'Cổng kết nối', value: 'RS232 & USB Device' },
      { label: 'Lồng kính chắn gió', value: '3 cửa kính cường lực tháo rời dễ vệ sinh' }
    ],
    features: [
      'Cung cấp đầy đủ chứng nhận CO/CQ cho phòng Lab',
      'Đa dạng chế độ: cân tỷ trọng, đếm mẫu, cân phần trăm',
      'Thanh khử tĩnh điện giảm sai số khi cân mẫu nhựa/bột'
    ],
    isBestSeller: true,
    warrantyMonths: 18,
    inStock: true
  },
  {
    id: 'prod-12',
    name: 'Cân Kỹ Thuật Shinko Vibra AJ-620E (620g / 0.001g)',
    slug: 'can-ky-thuat-shinko-vibra-aj-620e',
    sku: 'CPT-AJ620E',
    images: ['/images/cat-can-phan-tich.jpg'],
    price: 7600000,
    originalPrice: 8200000,
    capacityLabel: '620g (0.001g)',
    capacityGroup: 'Dưới 30kg',
    categorySlug: 'can-phan-tich',
    categoryName: 'Cân phân tích',
    brand: 'SHINKO',
    origin: 'Nhật Bản',
    shortDescription: 'Công nghệ cảm biến âm thoa Tuning-Fork độc quyền Nhật Bản, ổn định siêu nhanh, cực bền cho tiệm vàng & phòng QC.',
    description:
      'Cân kỹ thuật Shinko Vibra AJ-620E nổi tiếng nhờ công nghệ cảm biến Tuning-Fork chịu quá tải tốt và ít trôi số theo nhiệt độ. Thời gian khởi động ngắn, đáp ứng hoàn hảo cho nhu cầu cân vàng bạc, đá quý, hóa chất mỹ phẩm và kiểm tra chất lượng.',
    specs: [
      { label: 'Mức cân tối đa', value: '620g' },
      { label: 'Bước nhảy (d)', value: '0.001g (3 số lẻ)' },
      { label: 'Công nghệ cảm biến', value: 'Tuning-Fork (Nhật Bản)' },
      { label: 'Đơn vị cân', value: 'g, ct, lượng vàng, chỉ, phân, oz' },
      { label: 'Nguồn điện', value: 'Adapter AC 220V' }
    ],
    features: [
      'Độ ổn định số vượt trội trong điều kiện phòng thường',
      'Hỗ trợ đơn vị vàng chuẩn Việt Nam (lượng, chỉ, phân)',
      'Đĩa cân inox chống nhiễm từ'
    ],
    isBestSeller: false,
    warrantyMonths: 24,
    inStock: true
  },
  {
    id: 'prod-13',
    name: 'Đầu Cân Điện Tử Yaohua XK3190-A9 (Kèm Máy In)',
    slug: 'dau-can-dien-tu-yaohua-xk3190-a9',
    sku: 'PK-A9-PRINT',
    images: ['/images/service-repair.svg'],
    price: 3850000,
    capacityLabel: 'Dùng cho cân sàn & cân xe tải',
    capacityGroup: 'Trên 5 tấn',
    categorySlug: 'phu-kien-loadcell',
    categoryName: 'Phụ kiện & Loadcell',
    brand: 'YAOHUA',
    origin: 'Đài Loan',
    shortDescription: 'Bộ chỉ thị tích hợp sẵn máy in kim trong thân máy, lưu trữ 1.500 phiếu cân, chuyên dùng cho cân ô tô & cân sàn.',
    description:
      'Yaohua XK3190-A9 là giải pháp nâng cấp hoặc thay thế đầu cân tối ưu khi không muốn đặt máy tính ngoài hiện trường. Máy in kim tích hợp in phiếu cân rõ nét nhiều liên giấy carbon, dễ bảo trì và lập trình.',
    specs: [
      { label: 'Số lượng loadcell kết nối', value: 'Tối đa 8 loadcell 350Ω' },
      { label: 'Màn hình hiển thị', value: 'LED đỏ 7 số siêu sáng' },
      { label: 'Máy in tích hợp', value: 'In kim EPSON TM-U220 tương thích' },
      { label: 'Bộ nhớ', value: '1.500 bản ghi trọng lượng xe' },
      { label: 'Giao tiếp', value: 'RS232, cổng màn hình phụ' }
    ],
    features: [
      'Không cần máy tính vẫn in được phiếu cân chuẩn',
      'Chống nhiễu nguồn điện công nghiệp cực tốt',
      'Phụ kiện thay thế sẵn kho giá gốc'
    ],
    isBestSeller: false,
    warrantyMonths: 12,
    inStock: true
  }
]
