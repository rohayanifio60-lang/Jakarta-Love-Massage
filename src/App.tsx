import React, { useEffect, useMemo, useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { EditorialHeader } from './components/EditorialHeader';
import { HeroBroadsheet } from './components/HeroBroadsheet';
import { ServicesBroadsheet } from './components/ServicesBroadsheet';
import { InternationalDeskSection } from './components/InternationalDeskSection';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { MobileBottomNav, type MobileTabId } from './components/MobileBottomNav';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { BackToTopButton } from './components/BackToTopButton';
import { BrandLogo, WhatsAppIcon } from './components/BrandLogo';
import { SERVICE_ARTICLES, UI_COPY, type ServiceArticle } from './data/editorialContent';
import {
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
  getInitialLanguage,
  shouldSkipSplash,
  type Language,
} from './utils/whatsapp';
import {
  BASE_READER_COUNT,
  formatReaderCount,
  getArticleReaderCount,
  getInitialThemePreference,
  getInitialTotalReaders,
  getJakartaClockInfo,
  resolveJakartaTheme,
  type ThemePreference,
} from './utils/jakartaTime';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return getInitialLanguage(window.location.search, localStorage.getItem('jlm-lang'));
    } catch {
      return 'en';
    }
  });

  const [themePreference, setThemePreference] = useState<ThemePreference>(() => {
    try {
      return getInitialThemePreference(localStorage.getItem('jlm-theme-pref'));
    } catch {
      return 'auto';
    }
  });

  const [jakartaClock, setJakartaClock] = useState(() => getJakartaClockInfo());

  const effectiveTheme = useMemo(
    () => resolveJakartaTheme(themePreference, new Date()),
    // Re-evaluate whenever preference or minute/clock ticks
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [themePreference, jakartaClock.formattedTime],
  );

  const [totalReaders, setTotalReaders] = useState<number>(() => {
    try {
      const base = getInitialTotalReaders(localStorage.getItem('jlm-total-readers'));
      const visited = sessionStorage.getItem('jlm-session-counted');
      if (!visited) {
        sessionStorage.setItem('jlm-session-counted', '1');
        const next = Math.max(BASE_READER_COUNT, base + 1);
        localStorage.setItem('jlm-total-readers', String(next));
        return next;
      }
      return base;
    } catch {
      return BASE_READER_COUNT;
    }
  });

  const [articleReads, setArticleReads] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('jlm-article-reads');
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      return !shouldSkipSplash(window.location.search);
    } catch {
      return true;
    }
  });

  const [selectedArticle, setSelectedArticle] = useState<ServiceArticle | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<MobileTabId>('top');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setJakartaClock(getJakartaClockInfo());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (effectiveTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('jlm-theme-pref', themePreference);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [effectiveTheme, themePreference]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('jlm-lang', lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  const handleOpenArticle = (article: ServiceArticle) => {
    setSelectedArticle(article);
    setTotalReaders((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem('jlm-total-readers', String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setArticleReads((prev) => {
      const next = { ...prev, [article.id]: (prev[article.id] ?? 0) + 1 };
      try {
        localStorage.setItem('jlm-article-reads', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleMobileNavigate = (tab: Exclude<MobileTabId, 'whatsapp'>) => {
    setActiveMobileTab(tab);
    const target = document.getElementById(tab);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const copy = UI_COPY[lang];
  const footerWaUrl = buildWhatsAppUrl({ lang, context: 'general' });
  const selectedArticleIndex = selectedArticle
    ? SERVICE_ARTICLES.findIndex((s) => s.id === selectedArticle.id)
    : -1;
  const selectedArticleReadCount =
    selectedArticle && selectedArticleIndex >= 0
      ? getArticleReaderCount(selectedArticleIndex, articleReads[selectedArticle.id] ?? 0)
      : undefined;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#181615] dark:bg-[#111110] dark:text-[#F2EFE9] pb-20 md:pb-0 transition-colors duration-200">
      {showSplash && (
        <SplashScreen lang={lang} onComplete={() => setShowSplash(false)} />
      )}

      <EditorialHeader
        lang={lang}
        effectiveTheme={effectiveTheme}
        themePreference={themePreference}
        jakartaClock={jakartaClock}
        totalReaders={totalReaders}
        onToggleLanguage={setLang}
        onChangeThemePreference={setThemePreference}
      />

      <main>
        <HeroBroadsheet
          lang={lang}
          totalReaders={totalReaders}
          jakartaClock={jakartaClock}
          onSelectArticle={handleOpenArticle}
        />
        <ServicesBroadsheet
          lang={lang}
          articleReads={articleReads}
          onSelectArticle={handleOpenArticle}
        />
        <InternationalDeskSection lang={lang} />
      </main>

      <footer className="bg-[#F4F0E8] dark:bg-[#161412] border-t border-[#E5DFD3] dark:border-[#272420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#DED6C7] dark:border-[#2A2621]">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <BrandLogo className="w-7 h-7" />
                <span className="font-editorial text-xl font-semibold text-[#181615] dark:text-[#F2EFE9]">
                  {copy.brandName}
                </span>
              </div>
              <p className="text-sm text-[#57534E] dark:text-[#A8A29E] max-w-md">
                {copy.footer.tagline}
              </p>
              <p className="text-xs font-medium text-[#8B5E34] dark:text-[#C49A6C]">
                {copy.footer.notice}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a
                href={footerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] rounded-md bg-[#181615] text-[#FBF9F5] dark:bg-[#F2EFE9] dark:text-[#111110] hover:bg-[#2F2B28] dark:hover:bg-[#E2DDD3] text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>{copy.footer.whatsappDirect}</span>
              </a>
              <span className="text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                {WHATSAPP_NUMBER_DISPLAY}
              </span>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
            <p>{copy.footer.copyright}</p>
            <p>
              {jakartaClock.formattedTime} · {formatReaderCount(totalReaders, lang)}{' '}
              {lang === 'id' ? 'Pembaca Artikel' : 'Article Readers'}
            </p>
          </div>
        </div>
      </footer>

      <ArticleReaderModal
        article={selectedArticle}
        lang={lang}
        readCount={selectedArticleReadCount}
        onClose={() => setSelectedArticle(null)}
      />

      <MobileBottomNav
        lang={lang}
        activeTab={activeMobileTab}
        onNavigate={handleMobileNavigate}
      />

      <BackToTopButton lang={lang} />
      <WhatsAppFloatingButton lang={lang} />
    </div>
  );
}
