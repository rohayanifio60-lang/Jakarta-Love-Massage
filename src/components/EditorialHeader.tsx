import React from 'react';
import { Clock, Eye, Globe, Moon, Sun } from 'lucide-react';
import { BrandLogo, WhatsAppIcon } from './BrandLogo';
import { UI_COPY } from '../data/editorialContent';
import {
  buildWhatsAppUrl,
  formatJakartaEditionDate,
  type Language,
  type ThemeMode,
} from '../utils/whatsapp';
import {
  formatReaderCount,
  type JakartaClockInfo,
  type ThemePreference,
} from '../utils/jakartaTime';

interface EditorialHeaderProps {
  lang: Language;
  effectiveTheme: ThemeMode;
  themePreference: ThemePreference;
  jakartaClock: JakartaClockInfo;
  totalReaders: number;
  onToggleLanguage: (nextLang: Language) => void;
  onChangeThemePreference: (nextPref: ThemePreference) => void;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  lang,
  effectiveTheme,
  themePreference,
  jakartaClock,
  totalReaders,
  onToggleLanguage,
  onChangeThemePreference,
}) => {
  const copy = UI_COPY[lang];
  const editionDate = formatJakartaEditionDate(lang);
  const waHref = buildWhatsAppUrl({ lang, context: 'general' });
  const formattedReaders = formatReaderCount(totalReaders, lang);

  return (
    <>
      <header className="sticky top-0 z-30 h-13 md:h-16 bg-[#FBF9F5]/95 dark:bg-[#111110]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#272420]">
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-3 md:gap-8">
          <a
            href="#top"
            className="flex items-center gap-2 text-[#181615] dark:text-[#F2EFE9] whitespace-nowrap shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
          >
            <BrandLogo className="w-7 h-7 md:w-8 md:h-8 shrink-0" />
            <span className="font-editorial text-base sm:text-lg md:text-xl font-semibold tracking-tight truncate">
              {copy.brandName}
            </span>
          </a>

          <nav
            aria-label={lang === 'id' ? 'Navigasi Utama' : 'Primary Navigation'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E] dark:text-[#C7C1B8]"
          >
            <a
              href="#top"
              className="hover:text-[#181615] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.home}
            </a>
            <a
              href="#services"
              className="hover:text-[#181615] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.services}
            </a>
            <a
              href="#international"
              className="hover:text-[#181615] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.international}
            </a>
            <a
              href="#guide"
              className="hover:text-[#181615] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.guide}
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 min-h-[38px] sm:min-h-[40px] rounded-md bg-[#181615] text-[#FBF9F5] dark:bg-[#F2EFE9] dark:text-[#111110] hover:bg-[#2F2B28] dark:hover:bg-[#E2DDD3] text-[11px] sm:text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#25D366] shrink-0" />
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">{copy.nav.bookNow}</span>
            </a>
          </div>
        </div>
      </header>

      <div className="border-b border-[#E5DFD3] dark:border-[#272420] bg-[#F4F0E8] dark:bg-[#171513]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
            <span className="font-medium text-[#181615] dark:text-[#F2EFE9] capitalize">
              {editionDate}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#8B5E34] dark:text-[#C49A6C] tabular-nums">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{jakartaClock.formattedTime}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span
              className="inline-flex items-center gap-1 font-medium text-[#181615] dark:text-[#F2EFE9] tabular-nums"
              data-testid="masthead-reader-count"
            >
              <Eye className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A29E] shrink-0" aria-hidden="true" />
              <span>
                {formattedReaders} {lang === 'id' ? 'Pembaca Artikel' : 'Article Readers'}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <div
              role="group"
              aria-label={copy.controls.langLabel}
              className="inline-flex items-center p-0.5 rounded-md bg-[#EAE4D7] dark:bg-[#24211D] border border-[#D8D0C1] dark:border-[#342F2A]"
            >
              <Globe
                className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A29E] ml-2 mr-1 shrink-0"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onToggleLanguage('id')}
                aria-pressed={lang === 'id'}
                className={`px-2 sm:px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'id'
                    ? 'bg-[#FBF9F5] text-[#181615] dark:bg-[#111110] dark:text-[#F2EFE9] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#181615] dark:hover:text-[#F2EFE9]'
                }`}
              >
                <span className="sm:hidden">ID</span>
                <span className="hidden sm:inline">ID · Indonesia</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 sm:px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#FBF9F5] text-[#181615] dark:bg-[#111110] dark:text-[#F2EFE9] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#181615] dark:hover:text-[#F2EFE9]'
                }`}
              >
                <span className="sm:hidden">EN</span>
                <span className="hidden sm:inline">EN · English</span>
              </button>
            </div>

            <div
              role="group"
              aria-label={
                lang === 'id'
                  ? 'Mode Siang Malam Mengikuti Waktu Jakarta GMT+7'
                  : 'Day or Night Mode synced to Jakarta GMT+7'
              }
              className="inline-flex items-center p-0.5 rounded-md bg-[#EAE4D7] dark:bg-[#24211D] border border-[#D8D0C1] dark:border-[#342F2A]"
            >
              <button
                type="button"
                onClick={() => onChangeThemePreference('auto')}
                aria-pressed={themePreference === 'auto'}
                title={
                  lang === 'id'
                    ? 'Otomatis mengikuti waktu Jakarta GMT+7'
                    : 'Auto-synced with Jakarta GMT+7'
                }
                className={`px-2 sm:px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  themePreference === 'auto'
                    ? 'bg-[#FBF9F5] text-[#8B5E34] dark:bg-[#111110] dark:text-[#C49A6C] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#181615] dark:hover:text-[#F2EFE9]'
                }`}
              >
                <span className="sm:hidden">WIB</span>
                <span className="hidden sm:inline">Auto GMT+7</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeThemePreference('light')}
                aria-pressed={effectiveTheme === 'light' && themePreference !== 'auto'}
                className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  effectiveTheme === 'light'
                    ? 'bg-[#FBF9F5] text-[#181615] shadow-xs'
                    : 'text-[#A8A29E] hover:text-[#F2EFE9]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.controls.dayLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeThemePreference('dark')}
                aria-pressed={effectiveTheme === 'dark' && themePreference !== 'auto'}
                className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  effectiveTheme === 'dark'
                    ? 'bg-[#111110] text-[#F2EFE9] shadow-xs'
                    : 'text-[#57534E] hover:text-[#181615]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.controls.nightLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
