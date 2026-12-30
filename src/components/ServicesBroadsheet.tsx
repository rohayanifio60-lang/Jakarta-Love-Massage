import React, { useState } from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';
import {
  SERVICE_ARTICLES,
  UI_COPY,
  type ServiceArticle,
} from '../data/editorialContent';
import {
  buildWhatsAppUrl,
  filterItemsByCategory,
  type Language,
  type ServiceCategory,
} from '../utils/whatsapp';
import { SwedishBotanicalPlate, WhatsAppIcon } from './BrandLogo';
import { formatReaderCount, getArticleReaderCount } from '../utils/jakartaTime';

interface ServicesBroadsheetProps {
  lang: Language;
  articleReads: Record<string, number>;
  onSelectArticle: (article: ServiceArticle) => void;
}

export const ServicesBroadsheet: React.FC<ServicesBroadsheetProps> = ({
  lang,
  articleReads,
  onSelectArticle,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const copy = UI_COPY[lang];

  const filteredServices = filterItemsByCategory(SERVICE_ARTICLES, activeCategory);

  return (
    <section id="services" className="border-b border-[#E5DFD3] dark:border-[#272420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD3] dark:border-[#272420]">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8B5E34] dark:text-[#C49A6C] mb-2">
              {copy.servicesSection.eyebrow}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#181615] dark:text-[#F2EFE9] headline-balance">
              {copy.servicesSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#57534E] dark:text-[#C7C1B8] leading-relaxed">
              {copy.servicesSection.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Kategori Layanan' : 'Treatment Categories'}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#EFEAE0] dark:bg-[#1B1916] border border-[#E0D8C8] dark:border-[#2C2823] shrink-0"
          >
            {copy.servicesSection.filters.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FBF9F5] text-[#181615] dark:bg-[#111110] dark:text-[#F2EFE9] shadow-xs'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#181615] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredServices.map((service, index) => {
            const waUrl = buildWhatsAppUrl({
              lang,
              serviceTitle: service.title[lang],
              context: 'service',
            });
            const hasImageError = Boolean(brokenImages[service.id]);
            const sourceIndex = SERVICE_ARTICLES.findIndex((s) => s.id === service.id);
            const readerTotal = formatReaderCount(
              getArticleReaderCount(sourceIndex >= 0 ? sourceIndex : index, articleReads[service.id] ?? 0),
              lang,
            );

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between pb-8 border-b border-[#E5DFD3] dark:border-[#272420]"
              >
                <div>
                  <figure className="mb-4">
                    <div className="aspect-4/3 w-full overflow-hidden rounded-lg border border-[#E5DFD3] dark:border-[#272420] bg-[#EFEAE0] dark:bg-[#1A1816]">
                      {service.illustrationVariant === 'swedish' ? (
                        <SwedishBotanicalPlate className="w-full h-full object-cover" />
                      ) : service.image && !hasImageError ? (
                        <img
                          src={service.image}
                          alt={service.title[lang]}
                          referrerPolicy="no-referrer"
                          loading={index > 2 ? 'lazy' : 'eager'}
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                          <span className="font-editorial text-lg text-[#181615] dark:text-[#F2EFE9]">
                            {service.title[lang]}
                          </span>
                        </div>
                      )}
                    </div>
                    {service.illustrationVariant === 'swedish' && (
                      <figcaption className="mt-2 text-[11px] italic text-[#78716C] dark:text-[#A8A29E] font-editorial">
                        {copy.servicesSection.plateCaption}
                      </figcaption>
                    )}
                  </figure>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#78716C] dark:text-[#A8A29E] mb-2">
                    <span>{service.kicker[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{service.readTime[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium text-[#57534E] dark:text-[#C7C1B8]">
                      {readerTotal} {lang === 'id' ? 'dibaca' : 'reads'}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-[#181615] dark:text-[#F2EFE9] leading-snug headline-balance">
                    {service.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#8B5E34] dark:text-[#C49A6C] leading-relaxed">
                    {service.subtitle[lang]}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#44403C] dark:text-[#C7C1B8]">
                    {service.summary[lang]}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E] line-clamp-3">
                    {service.longDescription[lang][0]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECE6DA] dark:border-[#24211D] flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(service)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-md text-xs font-semibold text-[#181615] dark:text-[#F2EFE9] hover:bg-[#EFEAE0] dark:hover:bg-[#1D1B18] transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.servicesSection.readFull}</span>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-md bg-[#181615] text-[#FBF9F5] dark:bg-[#F2EFE9] dark:text-[#111110] hover:bg-[#2F2B28] dark:hover:bg-[#E2DDD3] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                    <span>{copy.servicesSection.bookViaWa}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
