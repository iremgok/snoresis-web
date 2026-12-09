import { useState } from 'react';
import { BellRing, Check, FlaskConical, ShieldCheck, Tag } from 'lucide-react';
import { COLORS, DEVICE } from '../../data/products';
import { isLight } from '../../lib/color';
import { scrollToSection } from '../../lib/format';
import type { ColorOption } from '../../types';
import { DeviceArt } from '../ui/DeviceArt';

const ColorChips = ({ value, onChange }: { value: ColorOption; onChange: (c: ColorOption) => void }) => (
  <fieldset>
    <legend className="mb-2.5 text-xs font-semibold text-slate-500">
      Renk kartelası: <span className="text-ink">{value.name}</span>
      {value.name === COLORS[0].name && <span className="text-slate-500"> (prototip)</span>}
    </legend>
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Cihaz rengi">
      {COLORS.map((c) => {
        const selected = c.name === value.name;
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(c)}
            className={`group flex cursor-pointer items-center gap-1.5 rounded-full border py-1 pr-3 pl-1 text-xs font-semibold transition ${
              selected ? 'border-ink bg-ink text-white' : 'border-line bg-white text-slate-600 hover:border-slate-400'
            }`}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full ring-1 ring-black/10" style={{ backgroundColor: c.hex }}>
              {selected && <Check size={11} strokeWidth={3.5} className={isLight(c.hex) ? 'text-ink' : 'text-white'} />}
            </span>
            {c.name}
          </button>
        );
      })}
    </div>
  </fieldset>
);

const StatusBanner = () => (
  <div className="relative isolate mb-8 overflow-hidden rounded-[1.75rem] bg-night px-6 py-5 text-white sm:px-8">
    <div className="absolute -top-16 -left-10 -z-10 h-48 w-48 rounded-full bg-brand/40 blur-3xl blob" />
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <p className="flex items-center gap-3.5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-[0_8px_20px_-8px_rgb(79_70_229/0.9)]">
          <FlaskConical size={21} strokeWidth={2.2} />
        </span>
        <span>
          <span className="block font-display text-lg leading-tight font-bold sm:text-xl">
            Araştırma Prototipi &amp; Kapalı Pilot
          </span>
          <span className="mt-0.5 block text-sm text-white/60">
            Cihaz şu an yalnızca pilot çalışmaya katılan gönüllülerle test ediliyor.
          </span>
        </span>
      </p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
        <li className="flex items-center gap-1.5">
          <Tag size={15} className="text-indigo-300" /> Satışta değil
        </li>
        <li className="flex items-center gap-1.5">
          <ShieldCheck size={15} className="text-indigo-300" /> Tescilli tıbbi cihaz değildir
        </li>
      </ul>
    </div>
  </div>
);

export const DeviceSection = () => {
  const [color, setColor] = useState(COLORS[0]);

  return (
    <section id="cihaz" className="relative bg-mist py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 max-w-xl">
          <div className="section-label">
            <span className="h-0.5 w-10 rounded-full bg-brand" />
            Cihaz
          </div>
          <h2 className="section-title-compact text-ink">Tek cihaz, iki parça</h2>
          <p className="text-body mt-4 text-slate-600">
            Parmak modülü ölçer, bilek ünitesi işler ve telefonunuza iletir. Hepsi tek bir cihaz: ayrı aksesuar, şarj
            istasyonu veya kılıf yok.
          </p>
        </div>

        <StatusBanner />

        <article className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-soft md:flex-row">
          <div className="relative flex aspect-[5/4] items-center justify-center bg-[radial-gradient(80%_70%_at_50%_45%,#ffffff_0%,#eef2f9_100%)] md:aspect-auto md:w-[55%] md:shrink-0">
            <span className="absolute top-5 left-5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
              Prototip
            </span>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="aspect-square w-[78%] max-w-[440px] rounded-full border border-brand/10" />
              <div className="absolute aspect-square w-[58%] max-w-[330px] rounded-full border border-dashed border-brand/15" />
            </div>
            <DeviceArt color={color.hex} className="relative w-[88%] max-w-[460px] py-6 transition duration-500 group-hover:scale-[1.03]" />
          </div>

          <div className="flex flex-col gap-5 p-7 md:flex-1 md:p-9">
            <div>
              <p className="text-xs font-semibold tracking-wide text-brand">{DEVICE.tagline}</p>
              <h3 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">{DEVICE.name}</h3>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                Satışta değil · Fiyat belirlenmedi
              </p>
            </div>

            <p className="text-body text-[0.95rem] leading-relaxed text-slate-600">{DEVICE.description}</p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {DEVICE.parts.map((p) => (
                <li key={p.title} className="rounded-2xl border border-line bg-paper p-4">
                  <p className="font-display font-semibold text-ink">{p.title}</p>
                  <p className="mt-0.5 text-sm text-slate-500">{p.text}</p>
                </li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
              {DEVICE.highlights.map((h) => (
                <li key={h} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-slate-400" />
                  {h}
                </li>
              ))}
            </ul>

            <ColorChips value={color} onChange={setColor} />

            <button
              type="button"
              onClick={() => scrollToSection('pilot')}
              className="btn mt-auto w-full bg-brand py-3.5 text-white hover:bg-brand-deep"
            >
              <BellRing size={17} strokeWidth={2.4} /> Haberdar Ol
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
