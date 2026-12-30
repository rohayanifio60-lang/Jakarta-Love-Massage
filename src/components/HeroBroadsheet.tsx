import React, { useState } from 'react';
import { ArrowUpRight, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE, SERVICE_ARTICLES, UI_COPY, type ServiceArticle } from '../data/editorialContent';
import { buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandLogo';

import { formatReaderCount, type JakartaClockInfo } from '../utils/jakartaTime';

interface HeroBroadsheetProps {
  lang: Language;
  totalReaders: number;
  jakartaClock: JakartaClockInfo;
  onSelectArticle: (article: ServiceArticle) => void;
}

export const HeroBroadsheet: React.FC<HeroBroadsheetProps> = ({
  lang,
  totalReaders,
  jakartaClock,
  onSelectArticle,
}) => {
  const copy = UI_COPY[lang];
  const [imgFailed, setImgFailed] = useState(false);

  const primaryWaUrl = buildWhatsAppUrl({ lang, context: 'general' });
  const urgentWaUrl = buildWhatsAppUrl({ lang, context: 'urgent' });
  const formattedReaders = formatReaderCount(totalReaders, lang);

  return (
    <section id="top" className="border-b border-[#E5DFD3] dark:border-[#272420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 md:pt-10 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <article className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8B5E34] dark:text-[#C49A6C] mb-3">
                {copy.hero.deskKicker}
              </p>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.13] tracking-tight text-[#181615] dark:text-[#F2EFE9] headline-balance">
                {copy.hero.headline}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#44403C] dark:text-[#D6D0C6] max-w-3xl">
                {copy.hero.deck}
              </p>

              <div className="mt-4 pt-3 border-t border-[#E5DFD3] dark:border-[#272420] flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
                  {copy.hero.byline} · {jakartaClock.formattedTime} · {formattedReaders}{' '}
                  {lang === 'id' ? 'Pembaca' : 'Readers'}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={primaryWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#8B5E34] hover:bg-[#744D29] dark:bg-[#C49A6C] dark:hover:bg-[#B28758] text-[#FBF9F5] dark:text-[#111110] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{copy.hero.primaryCta}</span>
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-md border border-[#D6CEBE] dark:border-[#342F2A] text-sm font-medium text-[#181615] dark:text-[#F2EFE9] hover:bg-[#F1ECE2] dark:hover:bg-[#1D1B18] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <figure className="mt-6">
              <div className="relative aspect-16/9 w-full overflow-hidden rounded-lg border border-[#E5DFD3] dark:border-[#272420] bg-[#ECE6DA] dark:bg-[#1B1916]">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt={copy.hero.figureCaption}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFEAE0] to-[#E2DACB] dark:from-[#1D1A17] dark:to-[#13110F]">
                    <ShieldCheck className="w-10 h-10 text-[#8B5E34] dark:text-[#C49A6C] mb-3" />
                    <p className="font-editorial text-xl text-[#181615] dark:text-[#F2EFE9]">
                      Jakarta Love Massage
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs italic text-[#78716C] dark:text-[#A8A29E] font-editorial">
                {copy.hero.figureCaption}
              </figcaption>
            </figure>
          </article>

          <aside className="lg:col-span-4 flex flex-col justify-between bg-[#F4F0E8] dark:bg-[#171513] border border-[#E5DFD3] dark:border-[#272420] rounded-lg p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#DED6C7] dark:border-[#2D2924]">
                <h2 className="font-editorial text-xl font-semibold text-[#181615] dark:text-[#F2EFE9]">
                  {copy.hero.sidebarHeading}
                </h2>
                <Clock
                  className="w-4 h-4 text-[#8B5E34] dark:text-[#C49A6C] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#44403C] dark:text-[#C7C1B8]">
                {copy.hero.sidebarLead}
              </p>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78716C] dark:text-[#A8A29E] mb-2">
                  {copy.hero.quickIndexLabel}
                </p>

                <ul className="divide-y divide-[#E3DCCE] dark:divide-[#2A2621]">
                  {SERVICE_ARTICLES.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectArticle(item)}
                        className="w-full py-3 min-h-[44px] flex items-baseline justify-between gap-3 text-left group transition-colors hover:text-[#8B5E34] dark:hover:text-[#C49A6C]"
                      >
                        <div className="flex items-baseline gap-2 min-w-0">
                          <span className="text-xs font-medium tabular-nums text-[#8B5E34] dark:text-[#C49A6C] shrink-0">
                            0{idx + 1}.
                          </span>
                          <span className="text-[13.5px] font-medium leading-snug text-[#181615] dark:text-[#F2EFE9] group-hover:text-[#8B5E34] dark:group-hover:text-[#C49A6C]">
                            {item.title[lang]}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#78716C] dark:text-[#A8A29E] whitespace-nowrap shrink-0">
                          {item.readTime[lang]}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DED6C7] dark:border-[#2D2924] space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78716C] dark:text-[#A8A29E]">
                  {lang === 'id' ? 'Protokol Layanan Panggilan' : 'Outcall Dispatch Protocol'}
                </p>
                <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                  {lang === 'id'
                    ? 'Terapis berangkat langsung ke hotel, apartemen, atau kediaman Anda dengan perlengkapan linen higienis, minyak botani hangat, dan identitas terverifikasi.'
                    : 'Therapists arrive directly at your hotel, serviced residence, or home carrying fresh linens, warmed botanical oils, and verified credentials.'}
                </p>
                <p className="font-editorial italic text-sm text-[#181615] dark:text-[#F2EFE9]">
                  {lang === 'id'
                    ? '“Privasi tamu dan ketepatan waktu adalah etika utama kami selama 24 jam.”'
                    : '“Guest discretion and punctuality guide every hour of our 24-hour desk.”'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#DED6C7] dark:border-[#2D2924]">
              <a
                href={urgentWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 min-h-[44px] rounded-md bg-[#181615] text-[#FBF9F5] dark:bg-[#F2EFE9] dark:text-[#111110] hover:bg-[#2F2B28] dark:hover:bg-[#E2DDD3] text-xs font-semibold tracking-wide transition-colors"
              >
                <span>{copy.hero.urgentCta}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E5DFD3] dark:border-[#272420] grid grid-cols-2 lg:grid-cols-4 gap-5">
          {copy.statsStrip.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] dark:text-[#A8A29E]">
                {stat.label}
              </p>
              <p className="font-editorial text-base sm:text-lg font-semibold text-[#181615] dark:text-[#F2EFE9] tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
