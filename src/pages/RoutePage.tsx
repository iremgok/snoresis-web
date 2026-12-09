import { Suspense, type ComponentType } from 'react';
import { ErrorBoundary } from '../components/ui/ErrorBoundary';
import { SnoresisLoading } from '../components/ui/SnoresisLoading';
import { LegalProvider } from '../context/LegalProvider';
import { ToastProvider } from '../context/ToastProvider';
import { isEmbedded } from '../lib/route';

/** Tek başına açılan sayfalar için sağlayıcılar (bildirim, yasal metinler). */
export const RoutePage = ({ page: Page }: { page: ComponentType }) => (
  <ErrorBoundary>
    <ToastProvider>
      <LegalProvider cookieBanner={!isEmbedded()}>
        <Suspense fallback={<SnoresisLoading variant="screen" />}>
          <Page />
        </Suspense>
      </LegalProvider>
    </ToastProvider>
  </ErrorBoundary>
);
