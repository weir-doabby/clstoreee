export function toPersianDigits(input: number | string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (d) => digits[Number(d)]);
}

export function formatToman(amount: number): string {
  const n = Math.max(0, Math.round(amount));
  const formatted = n.toLocaleString('en-US').replace(/,/g, '٬');
  return `${toPersianDigits(formatted)} ت`;
}

export function formatNumberFa(num: number): string {
  return toPersianDigits(num.toLocaleString('en-US').replace(/,/g, '٬'));
}

export function discountPercent(price: number, originalPrice?: number | null): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
