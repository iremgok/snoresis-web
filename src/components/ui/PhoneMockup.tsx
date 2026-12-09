import { Bell, Bluetooth, ChartLine, House, Sunrise, TriangleAlert, User, Wind, type LucideIcon } from 'lucide-react';
import { Emblem } from './Emblem';

// Uygulamanın gerçek "Ana Menü" ekranının birebir çizimi (Android, açık tema).
const SCORE = 12;
const GAUGE_C = 2 * Math.PI * 52;

const STATS = [
  { label: 'Yattınız', value: '01:40' },
  { label: 'Uyku Süresi', value: '7s 30dk' },
  { label: 'Uyku Kalitesi', value: '%80' },
  { label: 'Kalktınız', value: '09:10' },
];

const TOOLS: { icon: LucideIcon; label: string }[] = [
  { icon: Bluetooth, label: 'Bluetooth' },
  { icon: ChartLine, label: 'Apne Analizi' },
  { icon: Sunrise, label: 'Sabah Raporu' },
];

const TABS: { icon: LucideIcon; label: string }[] = [
  { icon: House, label: 'Ana Menü' },
  { icon: Bell, label: 'Bildirimler' },
  { icon: Wind, label: 'Nefes' },
  { icon: User, label: 'Hesabım' },
];

const StatusBar = () => (
  <div className="flex items-center justify-between px-5 pt-2.5 text-[0.62rem] font-semibold text-slate-600">
    <span className="tabular-nums">14:48</span>
    <span className="flex items-center gap-1" aria-hidden="true">
      <svg width="13" height="9" viewBox="0 0 16 10" fill="currentColor">
        <rect x="0" y="7" width="3" height="3" rx="0.8" />
        <rect x="4.3" y="5" width="3" height="5" rx="0.8" />
        <rect x="8.6" y="2.5" width="3" height="7.5" rx="0.8" />
        <rect x="12.9" y="0" width="3" height="10" rx="0.8" />
      </svg>
      <span className="grid h-3 min-w-[18px] place-items-center rounded-full bg-slate-600 px-1 text-[0.48rem] text-white">43</span>
    </span>
  </div>
);

const RiskGauge = () => (
  <div className="relative mx-auto mt-2 grid h-[8.5rem] w-[8.5rem] place-items-center">
    <div className="absolute inset-1 rounded-full bg-emerald-300/40 blur-md" />
    <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="#d1f0e1" stroke="#bfe8d4" strokeWidth="9" />
      <circle cx="60" cy="60" r="43" fill="#c7ecd9" />
      <circle
        cx="60"
        cy="60"
        r="52"
        fill="none"
        stroke="#2f9e6c"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${(SCORE / 100) * GAUGE_C} ${GAUGE_C}`}
      />
    </svg>
    <div className="relative font-display text-[2.4rem] leading-none font-extrabold text-slate-900 tabular-nums">{SCORE}</div>
  </div>
);

export const PhoneMockup = ({ className = '' }: { className?: string }) => (
  <div
    className={`relative mx-auto w-[272px] ${className}`}
    role="img"
    aria-label="Snoresis uygulaması Ana Menü ekranı: apne risk skoru 12, normal; uyku süresi 7 saat 30 dakika, uyku kalitesi yüzde 80"
  >
    {/* yan tuşlar */}
    <span className="absolute top-[120px] -right-[3px] h-14 w-[3px] rounded-r bg-[#2a3142]" />
    <span className="absolute top-[190px] -right-[3px] h-8 w-[3px] rounded-r bg-[#2a3142]" />

    {/* çerçeve + ince bezel */}
    <div className="rounded-[2.6rem] bg-gradient-to-b from-[#4a5263] via-[#262c39] to-[#3c4352] p-[3px] shadow-[0_50px_90px_-30px_rgb(0_0_0/0.65),0_0_0_1px_rgb(255_255_255/0.08)_inset]">
      <div className="rounded-[2.45rem] bg-black p-[6px]">
        <div className="relative flex h-[548px] flex-col overflow-hidden rounded-[2.1rem] bg-[#f7f7fb] text-slate-900">
          {/* ön kamera */}
          <span className="absolute top-2.5 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black ring-2 ring-[#1a1d26]" />
          <StatusBar />

          {/* üst başlık */}
          <div className="flex items-center justify-between border-b border-slate-200/80 px-3.5 pt-3 pb-2.5">
            <span className="flex items-center gap-2">
              <Emblem size={30} />
              <span className="leading-tight">
                <span className="block font-display text-[0.92rem] font-extrabold text-[#2b2f8f]">Snoresis</span>
                <span className="block text-[0.55rem] font-medium text-slate-500">Hoş Geldin</span>
              </span>
            </span>
            <span className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1 text-[0.55rem] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Bağlı
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col px-3.5">
            {/* apne risk skoru */}
            <RiskGauge />
            <div className="mt-1.5 text-center">
              <p className="font-display text-[0.8rem] font-bold">Apne Risk Skoru</p>
              <span className="mt-1 inline-block rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[0.55rem] font-semibold text-emerald-700">
                Normal
              </span>
            </div>

            {/* gece özeti */}
            <dl className="mt-3.5 grid grid-cols-4 divide-x divide-slate-200 border-b border-slate-200 pb-2.5 text-center">
              {STATS.map((s) => (
                <div key={s.label} className="px-0.5">
                  <dt className="text-[0.46rem] leading-tight text-slate-500">{s.label}</dt>
                  <dd className="mt-1 font-display text-[0.66rem] font-bold whitespace-nowrap tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="flex items-center justify-center gap-1.5 border-b border-slate-200 py-2 text-[0.6rem] font-semibold">
              <TriangleAlert size={12} className="text-rose-500" /> Dün gece 0 apne olayı
            </p>

            {/* araçlar */}
            <p className="mt-2.5 font-display text-[0.72rem] font-bold">Araçlar</p>
            <ul className="mt-2 grid grid-cols-3 gap-1 text-center">
              {TOOLS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-center gap-1">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-indigo-50 text-indigo-600">
                    <Icon size={15} />
                  </span>
                  <span className="text-[0.5rem] font-medium">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* alt gezinme çubuğu */}
          <nav className="mt-2 border-t border-slate-200 bg-white px-2 pt-1.5 pb-1" aria-hidden="true">
            <ul className="flex justify-between">
              {TABS.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={`flex flex-1 flex-col items-center gap-0.5 text-[0.5rem] font-medium ${
                    i === 0 ? 'text-indigo-600' : 'text-slate-500'
                  }`}
                >
                  <span className={`grid h-5 w-9 place-items-center rounded-full ${i === 0 ? 'bg-indigo-100' : ''}`}>
                    <Icon size={13} strokeWidth={i === 0 ? 2.4 : 2} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </nav>
          {/* Android gezinme tuşları */}
          <div className="flex items-center justify-around bg-[#2b2b2e] py-1.5 text-white/80" aria-hidden="true">
            <span className="flex gap-[2px]">
              <span className="h-2.5 w-[1.5px] bg-current" />
              <span className="h-2.5 w-[1.5px] bg-current" />
              <span className="h-2.5 w-[1.5px] bg-current" />
            </span>
            <span className="h-2.5 w-2.5 rounded-[4px] border-[1.5px] border-current" />
            <span className="h-2 w-2 rotate-45 border-b-[1.5px] border-l-[1.5px] border-current" />
          </div>
        </div>
      </div>
    </div>
  </div>
);
