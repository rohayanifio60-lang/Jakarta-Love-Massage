import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { UI_COPY, type ServiceArticle } from '../data/editorialContent';
import { buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { SwedishBotanicalPlate, WhatsAppIcon } from './BrandLogo';

import { formatReaderCount } from '../utils/jakartaTime';

interface ArticleReaderModalProps {
  article: ServiceArticle | null;
  lang: Language;
  readCount?: number;
  onClose: () => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  lang,
  readCount,
  onClose,
}) => {
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [article, onClose]);

  if (!article) return null;

  const waUrl = buildWhatsAppUrl({
    lang,
    serviceTitle: article.title[lang],
    context: 'service',
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-[#FBF9F5] dark:bg-[#141311] text-[#181615] dark:text-[#F2EFE9] border border-[#E5DFD3] dark:border-[#2C2823] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#FBF9F5]/95 dark:bg-[#141311]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-[#2C2823]">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8B5E34] dark:text-[#C49A6C] truncate tabular-nums">
            {article.kicker[lang]}
            {typeof readCount === 'number'
              ? ` · ${formatReaderCount(readCount, lang)} ${lang === 'id' ? 'Pembaca' : 'Readers'}`
              : ''}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.modal.close}
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#57534E] dark:text-[#A8A29E] hover:text-[#181615] dark:hover:text-[#F2EFE9] hover:bg-[#EFEAE0] dark:hover:bg-[#211E1A] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-8 py-6 sm:py-8">
          <h2
            id="article-modal-title"
            className="font-editorial text-2xl sm:text-4xl font-semibold leading-tight text-[#181615] dark:text-[#F2EFE9] headline-balance"
          >
            {article.title[lang]}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#57534E] dark:text-[#C7C1B8] leading-relaxed">
            {article.subtitle[lang]}
          </p>

          <div className="mt-6 aspect-16/9 w-full overflow-hidden rounded-lg border border-[#E5DFD3] dark:border-[#2C2823] bg-[#EFEAE0] dark:bg-[#1A1816]">
            {article.illustrationVariant === 'swedish' ? (
              <SwedishBotanicalPlate className="w-full h-full object-cover" />
            ) : (
              article.image && (
                <img
                  src={article.image}
                  alt={article.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )
            )}
          </div>

          <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#292524] dark:text-[#E2DDD3] max-w-prose">
            {article.longDescription[lang].map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'editorial-dropcap' : ''}>
                {paragraph}
              </p>
            ))}
          </div>

          <blockquote className="my-8 py-6 border-y border-[#DFD7C8] dark:border-[#2C2823] font-editorial italic text-xl sm:text-2xl text-[#181615] dark:text-[#F2EFE9] leading-relaxed">
            {article.pullQuote[lang]}
          </blockquote>

          <div className="rounded-lg bg-[#F4F0E8] dark:bg-[#1A1816] border border-[#E5DFD3] dark:border-[#2C2823] p-5 sm:p-6">
            <h3 className="font-editorial text-lg font-semibold text-[#181615] dark:text-[#F2EFE9] mb-4">
              {copy.modal.highlightsHeading}
            </h3>
            <ul className="space-y-2.5">
              {article.highlights[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#44403C] dark:text-[#D6D0C6]"
                >
                  <Check
                    className="w-4 h-4 text-[#8B5E34] dark:text-[#C49A6C] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 pt-4 border-t border-[#E3DCCE] dark:border-[#2C2823] text-xs text-[#78716C] dark:text-[#A8A29E]">
              {copy.modal.outcallOnlyNote} {article.therapistNote[lang]}
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[48px] rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-[#0D2114] text-sm font-bold transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{copy.modal.bookTreatment}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-md border border-[#D6CEBE] dark:border-[#342F2A] text-sm font-medium text-[#181615] dark:text-[#F2EFE9] hover:bg-[#EFEAE0] dark:hover:bg-[#1D1B18] transition-colors"
            >
              {copy.modal.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
