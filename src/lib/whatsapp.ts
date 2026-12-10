/**
 * Helper pemformatan nomor WhatsApp & telepon Indonesia.
 *
 * Membersihkan spasi, tanda `+`, `-`, titik, serta karakter non-digit lainnya,
 * dan otomatis mengubah awalan `0` (atau `8`) menjadi kode negara `62`.
 *
 * Contoh:
 * - `formatWhatsappNumber('0822-6447-0003')` -> `'6282264470003'`
 * - `formatWhatsappNumber('+62 822.6447.0003')` -> `'6282264470003'`
 */
export function formatWhatsappNumber(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0062')) return digits.slice(2);
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

/** Format tampilan nomor HP Indonesia yang rapi (contoh: +62 822-6447-0003). */
export function formatPhoneDisplay(phone: string): string {
  const clean = formatWhatsappNumber(phone);
  if (clean.startsWith('62') && clean.length >= 11) {
    const rest = clean.slice(2);
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`;
  }
  return phone;
}
