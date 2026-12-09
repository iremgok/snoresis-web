import { BellRing, Smartphone } from 'lucide-react';
import { scrollToSection } from '../../lib/format';
import { PhoneMockup } from '../ui/PhoneMockup';
import { SoundwaveMesh } from '../ui/SoundwaveMesh';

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
              <Smartphone size={22} className="text-emerald-300" aria-hidden="true" />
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
