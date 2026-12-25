import type { MouseEvent } from 'react';
import { FlaskConical } from 'lucide-react';
import { useLegal } from '../../context/legal';
import { MEDICAL_DISCLAIMER } from '../../data/legal';
import { NAV_LINKS, PROJECT, SITE } from '../../data/site';
import { scrollToSection } from '../../lib/format';
import type { PolicyKey } from '../../types';
import { Logo } from '../ui/Emblem';

const YEAR = new Date().getFullYear();

const MODAL_LINKS: { key: PolicyKey; label: string }[] = [
  { key: 'kvkk', label: 'KVKK Aydınlatma Metni' },
  { key: 'terms', label: 'Kullanım Koşulları' },
  { key: 'cookies', label: 'Çerez Politikası' },
];

const heading = 'mb-2.5 text-xs sm:mb-4 font-semibold tracking-widest text-white/65 uppercase';
const link = 'inline-flex min-h-6 cursor-pointer items-center text-left transition hover:text-white';

export const Footer = () => {
  const { openPolicy } = useLegal();

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="bg-night text-white/70">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-7 py-9 sm:gap-10 sm:py-14 md:grid-cols-[1.3fr_0.8fr_1.1fr_1fr]">
        <div className="col-span-2 max-w-xs md:col-span-1">
          <Logo light />
          <p className="mt-3 text-sm leading-relaxed sm:mt-4">
            Horlama ve uyku apnesi ön taraması için geliştirilen bir araştırma prototipi. İzmir'de geliştirildi.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80 sm:mt-6">
            <FlaskConical size={13} strokeWidth={2.4} /> Araştırma projesi · Kapalı pilot
          </span>
        </div>
        <nav aria-label="Alt menü">
          <p className={heading}>Sayfa</p>
          <ul className="space-y-0 text-sm sm:space-y-1">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Yasal">
          <p className={heading}>Yasal</p>
          <ul className="space-y-0 text-sm sm:space-y-1">
            <li>
              <a href="/gizlilik" className={link}>
                Gizlilik Politikası
              </a>
            </li>
            {MODAL_LINKS.map((l) => (
              <li key={l.key}>
                <button type="button" onClick={() => openPolicy(l.key)} className={link}>
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <a href="/hesap-silme" className={link}>
                Hesap ve Veri Silme
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className={heading}>İletişim</p>
          <ul className="space-y-0 text-sm sm:space-y-1">
            <li>
              <span className="text-white/65">Sorumlu:</span> {PROJECT.dataControllerName}
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`${link} break-all`}>
                {SITE.email}
              </a>
            </li>
            <li className="leading-relaxed">{SITE.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-4 sm:py-6">
          <p className="max-w-2xl text-xs leading-relaxed text-white/65">{MEDICAL_DISCLAIMER}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-3.5 text-xs sm:py-5">
          <p>
            © {YEAR} Snoresis · {PROJECT.affiliation}
          </p>
        </div>
      </div>
    </footer>
  );
};
