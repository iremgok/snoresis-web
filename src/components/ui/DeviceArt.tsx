import { useId } from 'react';
import { isLight, shade } from '../../lib/color';

interface Props {
  /** Kayış ve parmak modülü kabuğunun rengi */
  color: string;
  className?: string;
}

// Snoresis cihazı: bilek ünitesi (kayış + sensör/işlemci modülü) ve kabloyla bağlı parmak modülü.
// Seçilen renge göre yeniden boyanır; elektronik modüller her renkte koyu kalır.
export const DeviceArt = ({ color, className = '' }: Props) => {
  const uid = useId().replace(/:/g, '');
  const light = shade(color, 0.45);
  const dark = shade(color, -0.45);
  const edge = isLight(color) ? 'rgba(11,21,38,0.16)' : 'rgba(255,255,255,0.1)';

  return (
    <svg viewBox="0 0 260 200" className={className} role="img" aria-label="Snoresis cihazı: bilek ünitesi ve parmak modülü">
      <defs>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`s${uid}`}>
          <stop offset="0" stopColor="#0b1526" stopOpacity="0.28" />
          <stop offset="1" stopColor="#0b1526" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`l${uid}`}>
          <stop offset="0" stopColor="#ff4d6d" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff4d6d" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="130" cy="182" rx="112" ry="8" fill={`url(#s${uid})`} />

      {/* bilek ünitesi: kayış */}
      <g>
        <ellipse cx="88" cy="106" rx="62" ry="40" fill="none" stroke={dark} strokeWidth="19" />
        <ellipse cx="88" cy="100" rx="62" ry="40" fill="none" stroke={`url(#b${uid})`} strokeWidth="17" />
        <ellipse cx="88" cy="100" rx="70.5" ry="48.5" fill="none" stroke={edge} strokeWidth="1" />
        <path d="M38 78 A62 40 0 0 1 98 60.4" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* parmak modülüne giden kablo */}
      <path
        d="M118 132 C150 158 168 150 176 128 C182 112 186 104 196 102"
        fill="none"
        stroke="#232836"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M118 132 C150 158 168 150 176 128 C182 112 186 104 196 102"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* bilek ünitesi: modül */}
      <g>
        <rect x="54" y="120" width="70" height="40" rx="15" fill={shade(color, -0.6)} />
        <rect x="54" y="116" width="70" height="40" rx="15" fill="#1b2232" stroke={edge} />
        <rect x="62" y="123" width="54" height="26" rx="9" fill="#0d1320" />
        <path d="M68 136 h8 l4 -7 l5 13 l4 -6 h19" fill="none" stroke="#4dd6ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M64 119 Q89 114 114 119" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* parmak modülü: alt çene, üst kabuk, parmak yuvası */}
      <g>
        <rect x="190" y="100" width="58" height="30" rx="14" fill={shade(color, -0.55)} />
        <rect x="188" y="76" width="62" height="40" rx="19" fill={`url(#b${uid})`} stroke={edge} />
        <path d="M192 100 H246" stroke={shade(color, -0.5)} strokeWidth="1.6" />
        <ellipse cx="246" cy="103" rx="6" ry="11" fill="#0d1320" />
        <ellipse cx="236" cy="104" rx="12" ry="8" fill={`url(#l${uid})`} opacity="0.7" />
        <path d="M198 84 Q218 78 238 84" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="203" cy="92" r="2.4" fill="#2ee6a6" />
        <circle cx="203" cy="92" r="5.5" fill="#2ee6a6" opacity="0.18" />
      </g>
    </svg>
  );
};
