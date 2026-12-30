import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import type { Language } from '../utils/whatsapp';
import { UI_COPY } from '../data/editorialContent';

interface SplashScreenProps {
  lang: Language;
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ lang, onComplete }) => {
  const [progress, setProgress] = useState(18);
  const [exiting, setExiting] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(64), 220);
    const t2 = window.setTimeout(() => setProgress(100), 760);
    const t3 = window.setTimeout(() => setExiting(true), 1080);
    const t4 = window.setTimeout(() => onComplete(), 1420);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 200);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={copy.controls.loadingSubtitle}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FBF9F5] text-[#181615] dark:bg-[#111110] dark:text-[#F2EFE9] px-6 transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md flex flex-col items-center text-center">
        <div className="mb-6 transition-transform duration-500">
          <BrandLogo className="w-16 h-16" />
        </div>

        <p className="text-[11px] uppercase tracking-[0.26em] text-[#78716C] dark:text-[#A8A29E] mb-2">
          {copy.editionTag}
        </p>

        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#181615] dark:text-[#F2EFE9] headline-balance">
          Jakarta Love Massage
        </h1>

        <p className="mt-2.5 text-sm text-[#57534E] dark:text-[#A8A29E] max-w-xs">
          {copy.controls.loadingSubtitle}
        </p>

        <div className="mt-8 w-52 h-[2px] bg-[#E7E2D8] dark:bg-[#292524] overflow-hidden rounded-full">
          <div
            className="h-full bg-[#8B5E34] dark:bg-[#C49A6C] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-7 min-h-[44px] px-5 py-2 text-xs font-medium tracking-wide text-[#57534E] dark:text-[#A8A29E] hover:text-[#181615] dark:hover:text-[#F2EFE9] border border-[#D6CEBE] dark:border-[#2E2A26] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
        >
          {copy.controls.skipSplash}
        </button>
      </div>
    </div>
  );
};
