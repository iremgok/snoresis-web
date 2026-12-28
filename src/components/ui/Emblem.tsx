import { useId } from 'react';

// "Nabız S" logosu: mobil uygulamadakiyle aynı yollar (snoresis_app/tools/gen_brand_icons.py, 512 birimlik tuval).
// Değişirse public/favicon.svg ve index.html'deki açılış logosu da güncellenmelidir.
const PULSE_S =
  'M344 166C326 138 294 124 256 124C204 124 168 150 168 190C168 236 184 256 204 256L224 256L242 206L270 306L288 256L308 256C328 256 344 276 344 322C344 362 308 388 256 388C218 388 186 374 168 346';
const STAR = 'M384 92Q388 116 412 120Q388 124 384 148Q380 124 356 120Q380 116 384 92Z';

export const Emblem = ({ size = 36, className = '' }: { size?: number; className?: string }) => {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#27357F" />
          <stop offset="1" stopColor="#3D2F88" />
        </linearGradient>
      </defs>
      <circle cx="256" cy="256" r="256" fill={`url(#${id})`} />
      {/* ince kenar: logo koyu zeminde de ayrışsın */}
      <circle cx="256" cy="256" r="250" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="12" />
      <path d={PULSE_S} fill="none" stroke="#fff" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
      <path d={STAR} fill="#C9BFFF" />
    </svg>
  );
};

export const Logo = ({ light = false }: { light?: boolean }) => (
  <span className="flex items-center gap-2 sm:gap-2.5">
    <Emblem className="h-8 w-8 sm:h-9 sm:w-9" />
    <span className={`font-display text-lg font-bold sm:text-xl tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
      Snoresis
      <span className={`ml-1 align-super text-[0.7rem] font-semibold tracking-widest ${light ? 'text-indigo-300' : 'text-brand'}`}>AI</span>
    </span>
  </span>
);
