export const formatPrice = (price: number | null, priceLabel?: string): string => {
  if (price === null || price === undefined || Number.isNaN(price) || price <= 0) {
    return priceLabel || 'Liên Hệ'
  }
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0
  }).format(price)
}

export const toTelHref = (phone: string): string => {
  const digits = phone.replace(/[^\d+]/g, '')
  return `tel:${digits}`
}

export const toZaloHref = (phone: string): string => {
  const digits = phone.replace(/\D/g, '')
  return `https://zalo.me/${digits}`
}

/**
 * Bỏ dấu tiếng Việt để tìm kiếm sản phẩm mượt mà hơn
 * Ví dụ: "can ban" vẫn tìm thấy "Cân bàn điện tử"
 */
export const normalizeText = (value: string): string => {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .trim()
}
