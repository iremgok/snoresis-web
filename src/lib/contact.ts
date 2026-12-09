import { SITE } from '../data/site';
import { ApiError, FriendlyError, postJson } from './errors';

// Formlar /api/contact üzerinden doğrudan e-postayla gönderilir (Gmail SMTP + Turnstile doğrulaması).
// Sunucu yapılandırılmamışsa (503) ya da uç yoksa (404, ör. `npm run dev`) mesaj kaybolmasın diye
// ziyaretçinin e-posta uygulaması hazır bir mesajla açılır.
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

const SUBJECTS: Record<SubmissionKind, string> = {
  contact: 'Snoresis — İletişim formu',
  notify: 'Snoresis — Haberdar ol',
  pilot: 'Snoresis — Pilot çalışma başvurusu',
};

const mailtoFor = ({ kind, email, name, message, details }: Submission) => {
  const lines = [
    name && `Ad Soyad: ${name}`,
    `E-posta: ${email}`,
    ...Object.entries(details ?? {}).map(([k, v]) => `${k}: ${v}`),
    message && `\n${message}`,
  ].filter(Boolean);
  return `mailto:${SITE.email}?subject=${encodeURIComponent(SUBJECTS[kind])}&body=${encodeURIComponent(lines.join('\n'))}`;
};

/**
 * Formu gönderir. `'sent'`: sunucu e-postayı iletti. `'mail-app'`: sunucu kullanılamadığı için
 * e-posta uygulaması hazır bir mesajla açıldı; ziyaretçinin "Gönder"e basması gerekir.
 */
export const submitForm = async (data: Submission): Promise<'sent' | 'mail-app'> => {
  try {
    await postJson(ENDPOINT, data);
    return 'sent';
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 503)) {
      window.location.href = mailtoFor(data);
      return 'mail-app';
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
