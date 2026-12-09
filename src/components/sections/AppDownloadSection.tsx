import { BellRing } from 'lucide-react';
import { scrollToSection } from '../../lib/format';
import { PhoneMockup } from '../ui/PhoneMockup';
import { SoundwaveMesh } from '../ui/SoundwaveMesh';

const PlayGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 opacity-70" aria-hidden="true">
    <path d="M4.2 2.6 13.5 12l-9.3 9.4c-.3-.2-.5-.6-.5-1.1V3.7c0-.5.2-.9.5-1.1Z" fill="#00d7fe" />
    <path d="m16.6 8.9-3.1 3.1-9.3-9.4c.3-.2.8-.2 1.3.1l11.1 6.2Z" fill="#00f076" />
    <path d="m16.6 15.1-11.1 6.2c-.5.3-1 .3-1.3.1l9.3-9.4 3.1 3.1Z" fill="#ff3a44" />
    <path d="m20.3 13.2-3.7 1.9-3.1-3.1 3.1-3.1 3.7 2c1 .6 1 1.8 0 2.3Z" fill="#ffd500" />
  </svg>
);

export const AppDownloadSection = () => (
  <section id="uygulama" className="py-12 sm:py-24 md:py-32" aria-labelledby="app-title">
    <div className="container-x">
      <div className="relative isolate grid items-center gap-7 overflow-hidden rounded-[1.75rem] sm:gap-12 sm:rounded-[2.25rem] bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 px-5 py-9 text-white sm:px-12 sm:py-14 md:grid-cols-[1.2fr_1fr] md:py-16 lg:px-16">
        <SoundwaveMesh className="-z-10 text-white opacity-[0.04]" />
        <div className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-white/10 blur-2xl blob" />
        <div>
          <span className="eyebrow text-indigo-200 normal-case tracking-[0.12em]">Android</span>
          <h2 id="app-title" className="section-title">
            Snoresis Mobil Uygulaması
          </h2>
          <p className="text-body mt-3 max-w-md text-base leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
            Gece özetiniz, apne risk skorunuz ve sabah raporunuz tek ekranda. Uygulama şu an kapalı pilotta
            katılımcılarla test ediliyor; henüz Google Play’de yayında değil.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-9">
            <span
              className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-black/60 px-5 py-2.5 text-white"
              aria-label="Yakında Android'de"
            >
              <PlayGlyph />
              <span className="text-left leading-tight">
                <span className="block text-[0.68rem] text-white/60">Yakında</span>
                <span className="block font-display text-base font-semibold">Android’de</span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => scrollToSection('pilot')}
              className="btn border border-white/25 px-5 py-2.5 text-white hover:border-white/60 hover:bg-white/5"
            >
              <BellRing size={16} /> Yayınlanınca Haber Ver
            </button>
          </div>
        </div>
        <PhoneMockup className="max-sm:[zoom:0.72] md:rotate-[3deg]" />
      </div>
    </div>
  </section>
);
