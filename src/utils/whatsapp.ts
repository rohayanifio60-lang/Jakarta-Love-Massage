export type Language = 'id' | 'en';
export type ThemeMode = 'light' | 'dark';
export type ServiceCategory = 'all' | 'signature' | 'therapeutic' | 'heritage';

export const WHATSAPP_NUMBER_LOCAL = '081401610376';
export const WHATSAPP_NUMBER_DISPLAY = '+62 814-0161-0376';
export const WHATSAPP_NUMBER_INTL = '6281401610376';

export interface WhatsAppUrlOptions {
  lang?: Language;
  serviceTitle?: string;
  area?: string;
  context?: 'general' | 'service' | 'urgent';
}

export function normalizeIndonesianWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return `62${digits}`;
}

export function buildWhatsAppMessage(options: WhatsAppUrlOptions = {}): string {
  const lang: Language = options.lang ?? 'en';
  const context = options.context ?? (options.serviceTitle ? 'service' : 'general');

  if (lang === 'id') {
    if (context === 'service' && options.serviceTitle) {
      return `Halo Jakarta Love Massage, saya ingin memesan layanan panggilan 24 jam (${options.serviceTitle})${options.area ? ` di area ${options.area}` : ' di Jakarta'}. Mohon info ketersediaan terapis dan detail reservasinya.`;
    }
    if (context === 'urgent') {
      return 'Halo Jakarta Love Massage, saya butuh layanan massage panggilan segera (24 jam) di Jakarta. Mohon info terapis pria/wanita yang tersedia saat ini.';
    }
    return 'Halo Jakarta Love Massage, saya ingin berkonsultasi dan memesan layanan massage panggilan 24 jam di Jakarta. Mohon info ketersediaan terapis.';
  }

  if (context === 'service' && options.serviceTitle) {
    return `Hello Jakarta Love Massage, I would like to book a 24-hour outcall session for ${options.serviceTitle}${options.area ? ` in ${options.area}` : ' in Jakarta'}. Please share therapist availability and reservation details.`;
  }
  if (context === 'urgent') {
    return 'Hello Jakarta Love Massage, I would like to arrange an immediate 24-hour outcall massage in Jakarta. Could you share available male or female therapists?';
  }
  return 'Hello Jakarta Love Massage, I would like to inquire and reserve a 24-hour private outcall massage session in Jakarta.';
}

export function buildWhatsAppUrl(options: WhatsAppUrlOptions = {}): string {
  const intlNumber = normalizeIndonesianWhatsAppNumber(WHATSAPP_NUMBER_LOCAL);
  const message = buildWhatsAppMessage(options);
  return `https://wa.me/${intlNumber}?text=${encodeURIComponent(message)}`;
}

export function formatJakartaEditionDate(lang: Language, date: Date = new Date()): string {
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export function getInitialLanguage(search: string = '', stored?: string | null): Language {
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang');
  if (queryLang === 'id' || queryLang === 'en') {
    return queryLang;
  }
  if (stored === 'id' || stored === 'en') {
    return stored;
  }
  return 'en';
}

export function getInitialTheme(stored?: string | null): ThemeMode {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return 'light';
}

export function shouldSkipSplash(search: string = ''): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function filterItemsByCategory<T extends { category: Exclude<ServiceCategory, 'all'> }>(
  items: readonly T[],
  category: ServiceCategory,
): T[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}
