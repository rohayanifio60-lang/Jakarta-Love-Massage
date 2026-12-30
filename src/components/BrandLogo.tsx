import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="2"
      width="60"
      height="60"
      rx="14"
      className="fill-[#181615] dark:fill-[#F2EFE9]"
    />
    <rect
      x="6"
      y="6"
      width="52"
      height="52"
      rx="10"
      className="stroke-[#C49A6C] dark:stroke-[#8B5E34]"
      strokeWidth="1.2"
      strokeOpacity="0.55"
    />
    <path
      d="M32 48.5C22.2 42.2 15.5 35.5 15.5 27.6C15.5 22.1 19.8 17.8 25.1 17.8C28.1 17.8 30.6 19.3 32 21.6C33.4 19.3 35.9 17.8 38.9 17.8C44.2 17.8 48.5 22.1 48.5 27.6C48.5 35.5 41.8 42.2 32 48.5Z"
      className="stroke-[#C49A6C] dark:stroke-[#8B5E34]"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M32 15V48"
      className="stroke-[#F2EFE9] dark:stroke-[#181615]"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />
    <path
      d="M23.5 26.2C26.3 28.9 29.1 30.2 32 30.2C34.9 30.2 37.7 28.9 40.5 26.2"
      className="stroke-[#C49A6C] dark:stroke-[#8B5E34]"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.615 4.648 1.784 6.672L2.55 29.61l7.108-1.863a13.28 13.28 0 0 0 6.346 1.608h.005c7.363 0 13.337-5.974 13.337-13.338 0-3.562-1.388-6.912-3.908-9.431a13.255 13.255 0 0 0-9.434-3.919Zm0 24.442h-.004a11.06 11.06 0 0 1-5.638-1.543l-.405-.24-4.218 1.106 1.126-4.111-.264-.42a11.042 11.042 0 0 1-1.694-5.897c0-6.115 4.976-11.09 11.097-11.09 2.963 0 5.748 1.155 7.842 3.252a11.022 11.022 0 0 1 3.246 7.844c0 6.116-4.976 11.099-11.089 11.099Zm6.082-8.308c-.334-.167-1.974-.974-2.28-1.085-.306-.112-.528-.167-.751.167-.223.334-.862 1.085-1.057 1.308-.195.223-.39.25-.723.084-.334-.167-1.409-.519-2.684-1.656-.992-.885-1.662-1.978-1.857-2.312-.195-.334-.021-.514.146-.68.15-.15.334-.39.5-.584.167-.195.223-.334.334-.556.111-.223.056-.418-.028-.585-.084-.167-.751-1.81-1.03-2.478-.271-.651-.546-.563-.751-.573-.194-.01-.417-.012-.64-.012-.222 0-.584.083-.89.417-.306.334-1.168 1.141-1.168 2.783 0 1.642 1.196 3.228 1.363 3.451.167.223 2.353 3.593 5.7 5.039.796.344 1.418.549 1.903.703.8.254 1.528.218 2.104.132.642-.096 1.974-.807 2.253-1.586.278-.78.278-1.448.195-1.587-.084-.139-.306-.223-.64-.39Z" />
  </svg>
);

export const SwedishBotanicalPlate: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 480 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Classical Swedish Massage wave and anatomical stroke diagram"
  >
    <rect width="480" height="360" className="fill-[#F3EEE4] dark:fill-[#1A1816]" />
    <rect
      x="18"
      y="18"
      width="444"
      height="324"
      className="stroke-[#D6CEBE] dark:stroke-[#2E2A26]"
      strokeWidth="1"
    />
    <path
      d="M52 245C110 185 155 125 225 140C295 155 320 225 428 135"
      className="stroke-[#8B5E34] dark:stroke-[#C49A6C]"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M52 275C120 218 175 162 245 178C315 194 345 250 428 168"
      className="stroke-[#8B5E34]/55 dark:stroke-[#C49A6C]/55"
      strokeWidth="1.5"
      strokeDasharray="5 6"
      strokeLinecap="round"
    />
    <path
      d="M52 210C105 155 155 95 220 108C285 121 315 192 428 102"
      className="stroke-[#181615]/25 dark:stroke-[#F2EFE9]/25"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle
      cx="225"
      cy="140"
      r="7"
      className="fill-[#FBF9F5] stroke-[#8B5E34] dark:fill-[#111110] dark:stroke-[#C49A6C]"
      strokeWidth="2"
    />
    <circle
      cx="332"
      cy="185"
      r="5"
      className="fill-[#8B5E34] dark:fill-[#C49A6C]"
    />
    <circle
      cx="145"
      cy="168"
      r="5"
      className="fill-[#8B5E34]/70 dark:fill-[#C49A6C]/70"
    />
    <text
      x="36"
      y="54"
      className="fill-[#78716C] dark:fill-[#A8A29E]"
      fontSize="11"
      fontFamily="Plus Jakarta Sans, sans-serif"
      letterSpacing="2.4"
    >
      PLATE V · SWEDISH EFFLEURAGE &amp; PETRISSAGE
    </text>
    <text
      x="36"
      y="316"
      className="fill-[#57534E] dark:fill-[#A8A29E]"
      fontSize="11"
      fontFamily="Playfair Display, Georgia, serif"
      fontStyle="italic"
    >
      24-Hour Outcall · Certified Male &amp; Female Therapists · Jakarta
    </text>
  </svg>
);
