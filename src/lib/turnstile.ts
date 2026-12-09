// Geliştirmede Cloudflare'in her zaman geçen test anahtarı kullanılır.
const TEST_SITE_KEY = '1x00000000000000000000AA';
export const TURNSTILE_SITE_KEY =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) || (import.meta.env.DEV ? TEST_SITE_KEY : undefined);

