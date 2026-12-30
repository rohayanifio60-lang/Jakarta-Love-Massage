import React from 'react';
import { BookOpen, Compass, Home } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import { buildWhatsAppUrl, type Language } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandLogo';

export type MobileTabId = 'top' | 'services' | 'international' | 'whatsapp';

interface MobileBottomNavProps {
  lang: Language;
  activeTab: MobileTabId;
  onNavigate: (tab: Exclude<MobileTabId, 'whatsapp'>) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  lang,
  activeTab,
  onNavigate,
}) => {
  const copy = UI_COPY[lang];
  const waUrl = buildWhatsAppUrl({ lang, context: 'general' });

  const items: Array<{
    id: Exclude<MobileTabId, 'whatsapp'>;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'top',
      label: copy.mobileNav.home,
      icon: <Home className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'services',
      label: copy.mobileNav.services,
      icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'international',
      label: copy.mobileNav.desk,
      icon: <Compass className="w-5 h-5" aria-hidden="true" />,
    },
  ];

  return (
    <nav
      aria-label={lang === 'id' ? 'Menu Navigasi Bawah Seluler' : 'Mobile Bottom Navigation'}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] bg-[#FBF9F5]/95 dark:bg-[#141311]/95 backdrop-blur-md border-t border-[#DED6C7] dark:border-[#2C2823] px-2"
    >
      <div className="grid grid-cols-4 h-full items-center">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center min-h-[44px] w-full gap-0.5 text-[#57534E] dark:text-[#A8A29E] focus-visible:outline-2 focus-visible:outline-[#8B5E34]"
            >
              <span
                className={`px-4 py-1 rounded-full transition-colors ${
                  isActive
                    ? 'bg-[#8B5E34]/18 text-[#8B5E34] dark:bg-[#C49A6C]/22 dark:text-[#C49A6C]'
                    : 'text-[#57534E] dark:text-[#A8A29E]'
                }`}
              >
                {item.icon}
              </span>
              <span
                className={`text-[10px] leading-none tracking-tight whitespace-nowrap ${
                  isActive
                    ? 'font-bold text-[#181615] dark:text-[#F2EFE9]'
                    : 'font-medium text-[#57534E] dark:text-[#A8A29E]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[44px] w-full gap-0.5 text-[#181615] dark:text-[#F2EFE9]"
        >
          <span className="px-4 py-1 rounded-full bg-[#25D366]/18 text-[#15803D] dark:text-[#25D366]">
            <WhatsAppIcon className="w-5 h-5" />
          </span>
          <span className="text-[10px] font-semibold leading-none tracking-tight whitespace-nowrap">
            {copy.mobileNav.whatsapp}
          </span>
        </a>
      </div>
    </nav>
  );
};
