import { useId, type SVGProps } from 'react';
import { isLight, shade } from '../../lib/color';
import {
  body,
  BODY_H,
  cable,
  CABLE_START,
  finger,
  FINGER_AT,
  FINGER_H,
  fingerNotch,
  fingerStrap,
  GROUND,
  planeMatrix,
  project,
  strap,
  type Facet,
} from '../../lib/deviceGeometry';

interface Props extends Pick<SVGProps<SVGSVGElement>, 'x' | 'y' | 'width' | 'height'> {
  /** Kasa, kayış ve parmak modülünün rengi */
  color: string;
  className?: string;
  /** Koyu zeminde yer gölgesi yerine hafif ışık kullanılır */
  onDark?: boolean;
}

const Facets = ({ list, color, bias = 0 }: { list: Facet[]; color: string; bias?: number }) =>
  list.map(({ d, tone }) => {
    const fill = shade(color, Math.max(-0.85, Math.min(0.85, tone + bias)));
    // Aynı renkte ince kontur, komşu yüzeyler arasındaki kılcal boşlukları kapatır
    return <path key={d} d={d} fill={fill} stroke={fill} strokeWidth="0.5" strokeLinejoin="round" />;
  });

// Snoresis cihazı: kayışlı bilek ünitesi ve kabloyla bağlı parmak modülü (ekransız, gerçek kasanın oranlarında).
export const DeviceArt = ({ color, className = '', onDark = false, ...frame }: Props) => {
  const uid = useId().replace(/:/g, '');
  const light = isLight(color);
  const ink = light ? '#1b2232' : '#ffffff';
  const cableTone = onDark ? '#8f9ab5' : '#262b38';
  const gland = project(CABLE_START);

  return (
    <svg
      viewBox="0 0 260 200"
      className={className}
      role="img"
      aria-label="Snoresis cihazı: kayışlı bilek ünitesi ve kabloyla bağlı parmak modülü"
      {...frame}
    >
      <defs>
        <linearGradient id={`t${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(color, 0.34)} />
          <stop offset="0.5" stopColor={shade(color, 0.12)} />
          <stop offset="1" stopColor={shade(color, light ? -0.06 : 0.02)} />
        </linearGradient>
        <radialGradient id={`s${uid}`}>
          <stop offset="0" stopColor={onDark ? '#050a18' : '#0b1526'} stopOpacity={onDark ? 0.7 : 0.3} />
          <stop offset="1" stopColor={onDark ? '#050a18' : '#0b1526'} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`l${uid}`}>
          <stop offset="0" stopColor="#ff5a72" />
          <stop offset="0.35" stopColor="#ff3355" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff3355" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={GROUND.body[0]} cy={GROUND.body[1] + 2} rx="58" ry="17" fill={`url(#s${uid})`} />
      <ellipse cx={GROUND.finger[0]} cy={GROUND.finger[1] + 2} rx="46" ry="17" fill={`url(#s${uid})`} />

      {/* bilek ünitesi: kayış ve kasa */}
      <Facets list={strap.inside} color={color} />
      <Facets list={strap.outside} color={color} bias={-0.06} />
      <Facets list={strap.edge} color={color} />
      <Facets list={body.facets} color={color} />
      <path d={body.top} fill={`url(#t${uid})`} />
      <g transform={planeMatrix(BODY_H)}>
        <rect x="-26.5" y="-13.5" width="53" height="27" rx="4.5" fill="none" stroke={ink} strokeOpacity="0.14" strokeWidth="0.5" />
        <text
          x="-22"
          y="2.6"
          fontSize="7.6"
          fontWeight="700"
          letterSpacing="-0.2"
          fill={ink}
          fillOpacity={light ? 0.75 : 0.85}
          fontFamily="var(--font-display)"
        >
          Snoresis
        </text>
        {/* durum ışıkları, aç / kapa anahtarı ve ses delikleri */}
        <circle cx="-19.5" cy="-8.6" r="2.6" fill="#2ee6a6" opacity="0.25" />
        <circle cx="-19.5" cy="-8.6" r="1.2" fill="#2ee6a6" />
        <circle cx="-14.8" cy="-8.6" r="1.2" fill={ink} fillOpacity="0.22" />
        <rect x="14" y="-11" width="9" height="4.6" rx="2.3" fill="#0d1320" fillOpacity="0.8" />
        <rect x="18.4" y="-10.3" width="3.9" height="3.2" rx="1.6" fill="#dfe5f0" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={16 + i * 2.8} cy="8.4" r="0.75" fill={light ? '#0d1320' : '#000'} fillOpacity="0.6" />
        ))}
      </g>

      {/* kablo */}
      <ellipse cx={gland[0]} cy={gland[1]} rx="4" ry="5" fill="#10141f" />
      <path d={cable} fill="none" stroke={cableTone} strokeWidth="4.4" strokeLinecap="round" />
      <path d={cable} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1" strokeLinecap="round" transform="translate(-0.7 -0.9)" />

      {/* parmak modülü: yuva, optik sensör ve parmak bandı */}
      <Facets list={finger.facets} color={color} />
      <path d={finger.top} fill={`url(#t${uid})`} />
      <path d={fingerNotch} fill="#0a0f1b" />
      <g transform={planeMatrix(FINGER_H, 0, 0, FINGER_AT)}>
        <rect x="-15" y="-8" width="32" height="16" rx="1.5" fill="#0a0f1b" />
        <rect x="-15" y="-8" width="32" height="4.5" fill="#fff" fillOpacity="0.07" />
        <circle cx="9.5" cy="0" r="9" fill={`url(#l${uid})`} />
        <circle cx="9.5" cy="0" r="1.6" fill="#ffd9df" />
      </g>
      <Facets list={fingerStrap.inside} color={color} />
      <Facets list={fingerStrap.outside} color={color} bias={-0.04} />
      <Facets list={fingerStrap.edge} color={color} />
    </svg>
  );
};
