import type { Language, ThemeMode } from './whatsapp';

export type ThemePreference = 'auto' | ThemeMode;

export const BASE_READER_COUNT = 9689;

const ARTICLE_READ_OFFSETS = [0, 142, 278, 415, 589, 834] as const;

export interface JakartaClockInfo {
  hour: number;
  minute: number;
  formattedTime: string;
  isDaytime: boolean;
}

export function getJakartaClockInfo(date: Date = new Date()): JakartaClockInfo {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const parsedHour = Number.parseInt(hourPart, 10);
  const hour = Number.isNaN(parsedHour) ? 12 : parsedHour % 24;
  const parsedMinute = Number.parseInt(minutePart, 10);
  const minute = Number.isNaN(parsedMinute) ? 0 : parsedMinute;

  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');

  return {
    hour,
    minute,
    formattedTime: `${hh}:${mm} WIB (GMT+7)`,
    isDaytime: hour >= 6 && hour < 18,
  };
}

export function resolveJakartaTheme(
  preference: ThemePreference,
  date: Date = new Date(),
): ThemeMode {
  if (preference === 'light' || preference === 'dark') {
    return preference;
  }
  return getJakartaClockInfo(date).isDaytime ? 'light' : 'dark';
}

export function getInitialThemePreference(stored?: string | null): ThemePreference {
  if (stored === 'light' || stored === 'dark' || stored === 'auto') {
    return stored;
  }
  return 'auto';
}

export function getInitialTotalReaders(stored?: string | null): number {
  if (!stored) {
    return BASE_READER_COUNT;
  }
  const parsed = Number.parseInt(stored, 10);
  if (Number.isNaN(parsed) || parsed < BASE_READER_COUNT) {
    return BASE_READER_COUNT;
  }
  return parsed;
}

export function getArticleReaderCount(articleIndex: number, extraReads: number = 0): number {
  const safeIndex = Math.max(0, articleIndex);
  const baseOffset =
    safeIndex < ARTICLE_READ_OFFSETS.length
      ? ARTICLE_READ_OFFSETS[safeIndex]
      : safeIndex * 117;
  return BASE_READER_COUNT + baseOffset + Math.max(0, extraReads);
}

export function formatReaderCount(count: number, lang: Language): string {
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  return new Intl.NumberFormat(locale).format(count);
}
