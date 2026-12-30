import React from 'react';
import { UI_COPY } from '../data/editorialContent';
import { buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandLogo';

interface WhatsAppFloatingButtonProps {
  lang: Language;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ lang }) => {
  const copy = UI_COPY[lang];
  const waUrl = buildWhatsAppUrl({ lang, context: 'general' });

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.floatingWaLabel}
      title={copy.floatingWaLabel}
      className="fixed bottom-[74px] right-4 md:bottom-7 md:right-7 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-black/20 dark:shadow-black/50 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
};
