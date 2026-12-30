import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { Language } from '../utils/whatsapp';

interface BackToTopButtonProps {
  lang: Language;
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({ lang }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const label = lang === 'id' ? 'Kembali ke atas' : 'Back to top';

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={label}
      title={label}
      className={`fixed bottom-[138px] right-4 md:bottom-24 md:right-7 z-40 inline-flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FBF9F5] dark:bg-[#1E1C19] text-[#181615] dark:text-[#F2EFE9] border border-[#D6CEBE] dark:border-[#3A352F] shadow-md shadow-black/15 dark:shadow-black/45 cursor-pointer hover:bg-[#EFEAE0] dark:hover:bg-[#2A2622] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
};
