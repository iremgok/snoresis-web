import { SITE } from '../data/site';
import { ApiError, FriendlyError, postJson } from './errors';

// Formlar /api/contact üzerinden doğrudan e-postayla gönderilir (Gmail SMTP + Turnstile doğrulaması).
// Ziyaretçinin e-posta uygulaması hiçbir durumda açılmaz.
const ENDPOINT = '/api/contact';

export type SubmissionKind = 'contact' | 'notify' | 'pilot';

export interface Submission {
  kind: SubmissionKind;
  email: string;
  name?: string;
  message?: string;
  /** Ek alanlar (ör. yaş onayı) */
  details?: Record<string, string>;
  /** Cloudflare Turnstile token'ı */
  token?: string | null;
  /** Bal küpü alanı */
  website?: string;
}

/** Formu gönderir; başarısız olursa kullanıcıya gösterilecek bir hata fırlatır. */
export const submitForm = async (data: Submission): Promise<void> => {
  try {
    await postJson(ENDPOINT, data);
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 503)) {
      // Sunucu ucu yok (ör. `npm run dev`) ya da Gmail/Turnstile anahtarları girilmemiş
      throw new FriendlyError(
        `Form şu anda gönderilemiyor. Lütfen ${SITE.email} adresine doğrudan yazın.`,
        'Gönderim geçici olarak kapalı',
      );
    }
    if (err instanceof ApiError && err.status === 403) {
      throw new FriendlyError('Robot doğrulaması geçersiz ya da süresi dolmuş. Lütfen kutuyu yeniden doğrulayın.', 'Doğrulama gerekli');
    }
    if (err instanceof ApiError && err.status === 400) {
      throw new FriendlyError('Bazı alanlar geçersiz. Lütfen e-posta adresinizi ve diğer alanları kontrol edin.', 'Form gönderilemedi');
    }
    throw err;
  }
};
