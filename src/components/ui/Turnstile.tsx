import { useEffect, useRef, useState } from 'react';
import { TURNSTILE_SITE_KEY } from '../../lib/turnstile';

// Cloudflare Turnstile: gerçek "Ben robot değilim" doğrulaması. Token sunucuda (/api/contact) doğrulanır.
// Betik yalnızca form ekrana yaklaştığında yüklenir; çerezle izleme yapmaz.
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<TurnstileApi> | null = null;

const loadScript = () => {
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile')));
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error('turnstile'));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
};

interface Props {
  /** Doğrulama tamamlanınca token, süresi dolunca / hata olunca null */
  onToken: (token: string | null) => void;
  error?: string;
}

/** Yeniden doğrulama gerektiğinde bileşene yeni bir `key` verin. */
export const Turnstile = ({ onToken, error }: Props) => {
  const box = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  useEffect(() => {
    onTokenRef.current = onToken;
  });
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  // Form ekrana yaklaşınca yükle
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !TURNSTILE_SITE_KEY || !box.current) return;
    let id: string | undefined;
    let cancelled = false;
    // Turnstile token'ı etiketsiz gizli bir alana yazar; ekran okuyucular ve erişilebilirlik
    // denetimleri için etiketlenir ve sekme sırasından çıkarılır.
    const label = () =>
      box.current?.querySelectorAll<HTMLElement>('input[name="cf-turnstile-response"], textarea').forEach((f) => {
        f.setAttribute('aria-label', 'Güvenlik doğrulaması yanıtı');
        f.setAttribute('aria-hidden', 'true');
        f.tabIndex = -1;
      });
    const mo = new MutationObserver(label);
    mo.observe(box.current, { childList: true, subtree: true });
    loadScript()
      .then((api) => {
        if (cancelled || !box.current) return;
        id = api.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          language: 'tr',
          theme: 'light',
          size: 'flexible',
          callback: (t: string) => onTokenRef.current(t),
          'expired-callback': () => onTokenRef.current(null),
          'error-callback': () => onTokenRef.current(null),
        });
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      mo.disconnect();
      if (id) window.turnstile?.remove(id);
    };
  }, [visible]);

  if (!TURNSTILE_SITE_KEY) return null;

  return (
    <div>
      <div ref={box} data-captcha className="min-h-[65px]" />
      {failed && (
        <span className="mt-1 block text-xs text-rose-500">
          Robot doğrulaması yüklenemedi. Reklam engelleyicinizi kapatıp sayfayı yenileyin.
        </span>
      )}
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </div>
  );
};
