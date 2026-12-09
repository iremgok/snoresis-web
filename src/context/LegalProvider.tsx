import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { CookieBanner } from '../components/legal/CookieBanner';
import { PolicyModal } from '../components/legal/PolicyModal';
import type { CookieNotice, PolicyKey } from '../types';
import { LegalContext, type LegalContextValue } from './legal';

const STORAGE_KEY = 'snoresis-cookie-notice-v2';

const loadNotice = (): CookieNotice | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CookieNotice) : null;
  } catch {
    return null;
  }
};

/** `cookieBanner={false}`: mobil uygulamanın WebView'inde bilgilendirme bandı gösterilmez. */
export const LegalProvider = ({ children, cookieBanner = true }: { children: ReactNode; cookieBanner?: boolean }) => {
  const [policy, setPolicy] = useState<PolicyKey | null>(null);
  const [showBanner, setShowBanner] = useState(() => !loadNotice());

  const acknowledge = useCallback(() => {
    setShowBanner(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ acknowledgedAt: new Date().toISOString() } satisfies CookieNotice));
    } catch {
      // Depolama kapalıysa bant yalnızca bu oturum için kapanır.
    }
  }, []);

  const value = useMemo<LegalContextValue>(() => ({ openPolicy: setPolicy }), []);

  return (
    <LegalContext.Provider value={value}>
      {children}
      {cookieBanner && showBanner && <CookieBanner onAcknowledge={acknowledge} onOpenPolicy={() => setPolicy('cookies')} />}
      {policy && <PolicyModal policy={policy} onClose={() => setPolicy(null)} />}
    </LegalContext.Provider>
  );
};
