import React, { useState } from 'react';
import { ChevronDown, Globe, MapPin, ShieldCheck } from 'lucide-react';
import {
  COVERAGE_ZONES,
  EDITORIAL_FAQS,
  UI_COPY,
} from '../data/editorialContent';
import { buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandLogo';

interface InternationalDeskSectionProps {
  lang: Language;
}

export const InternationalDeskSection: React.FC<InternationalDeskSectionProps> = ({
  lang,
}) => {
  const copy = UI_COPY[lang];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="international" className="border-b border-[#E5DFD3] dark:border-[#272420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8B5E34] dark:text-[#C49A6C] mb-2">
              {copy.internationalSection.eyebrow}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#181615] dark:text-[#F2EFE9] headline-balance">
              {copy.internationalSection.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg font-medium text-[#44403C] dark:text-[#D6D0C6] leading-relaxed">
              {copy.internationalSection.lead}
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.78] text-[#44403C] dark:text-[#C7C1B8] max-w-prose">
              {copy.internationalSection.body.map((para, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-[#E5DFD3] dark:border-[#272420]">
              {copy.internationalSection.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8B5E34] dark:text-[#C49A6C]">
                    {idx === 0 ? (
                      <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span className="tabular-nums">0{idx + 1}.</span>
                  </div>
                  <h3 className="font-editorial text-lg font-semibold text-[#181615] dark:text-[#F2EFE9]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="rounded-lg bg-[#F4F0E8] dark:bg-[#171513] border border-[#E5DFD3] dark:border-[#272420] p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#DED6C7] dark:border-[#2D2924]">
                <h3 className="font-editorial text-xl font-semibold text-[#181615] dark:text-[#F2EFE9]">
                  {copy.internationalSection.coverageHeading}
                </h3>
                <MapPin
                  className="w-4 h-4 text-[#8B5E34] dark:text-[#C49A6C] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4 divide-y divide-[#E3DCCE] dark:divide-[#2A2621]">
                {COVERAGE_ZONES.map((zone) => (
                  <div key={zone.region.en} className="py-3.5 first:pt-1 last:pb-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-editorial text-base font-semibold text-[#181615] dark:text-[#F2EFE9]">
                        {zone.region[lang]}
                      </h4>
                      <span className="text-[11px] font-medium text-[#8B5E34] dark:text-[#C49A6C] tabular-nums whitespace-nowrap shrink-0">
                        {zone.arrivalNote[lang]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                      {zone.districts}
                    </p>
                    <div className="mt-2">
                      <a
                        href={buildWhatsAppUrl({ lang, area: zone.region[lang], context: 'service', serviceTitle: '24H Outcall Massage' })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#181615] dark:text-[#F2EFE9] hover:text-[#8B5E34] dark:hover:text-[#C49A6C] underline underline-offset-4"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>
                          {lang === 'id'
                            ? `Pesan area ${zone.region.id}`
                            : `Dispatch to ${zone.region.en}`}
                        </span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="guide"
              className="rounded-lg border border-[#E5DFD3] dark:border-[#272420] p-5 sm:p-6 bg-[#FBF9F5] dark:bg-[#111110]"
            >
              <h3 className="font-editorial text-xl font-semibold text-[#181615] dark:text-[#F2EFE9] pb-3 border-b border-[#E5DFD3] dark:border-[#272420]">
                {copy.internationalSection.faqHeading}
              </h3>

              <div className="divide-y divide-[#E5DFD3] dark:divide-[#272420]">
                {EDITORIAL_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question.en} className="py-2">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#181615] dark:text-[#F2EFE9] hover:text-[#8B5E34] dark:hover:text-[#C49A6C] transition-colors"
                      >
                        <span>{faq.question[lang]}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-3 text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
                          {faq.answer[lang]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
