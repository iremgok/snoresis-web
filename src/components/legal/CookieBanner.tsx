import { Cookie } from 'lucide-react';

interface Props {
  onAcknowledge: () => void;
  onOpenPolicy: () => void;
}

// Site analitik veya pazarlama çerezi kullanmaz; bu yüzden onay değil, yalnızca bilgilendirme gösterilir.
export const CookieBanner = ({ onAcknowledge, onOpenPolicy }: Props) => (
  <div
    role="region"
    aria-label="Çerez bilgilendirmesi"
    className="animate-rise fixed inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-[45] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:left-6 lg:left-auto lg:max-w-xl"
  >
    <div className="rounded-2xl border border-line bg-white/95 p-3.5 shadow-lift backdrop-blur-xl sm:rounded-3xl sm:p-6">
      <div className="flex items-start gap-3.5">
        <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand sm:grid">
          <Cookie size={20} />
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-ink sm:text-base">Yalnızca zorunlu depolama</p>
          <p className="mt-0.5 text-xs leading-snug text-slate-600 sm:mt-1 sm:text-[0.82rem] sm:leading-relaxed">
            Bu site analitik, reklam veya pazarlama çerezi kullanmaz. Tarayıcınızda yalnızca bu bildirimi gördüğünüz
            bilgisi saklanır; formlardaki robot doğrulaması (Cloudflare Turnstile) izleme yapmaz. Ayrıntılar için{' '}
            <button type="button" onClick={onOpenPolicy} className="cursor-pointer font-semibold text-brand underline-offset-2 hover:underline">
              Çerez Politikası
            </button>
            .
          </p>
        </div>
      </div>
      <div className="mt-3 flex sm:mt-4 sm:justify-end">
        <button type="button" onClick={onAcknowledge} className="btn-primary flex-1 px-3 py-2 text-xs sm:flex-none sm:px-6 sm:py-2.5 sm:text-sm">
          Anladım
        </button>
      </div>
    </div>
  </div>
);
