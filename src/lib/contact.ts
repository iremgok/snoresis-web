import { SITE } from '../data/site';
import { postJson } from './errors';

// Form servisi adresi (ör. Formspree / kendi API'niz). Tanımlı değilse mesaj, ziyaretçinin
// e-posta uygulamasında hazır bir e-posta olarak açılır; böylece hiçbir başvuru kaybolmaz.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export type SubmissionKind = 'contact' | 'notify' | 'pilot';

export interface Submission {
  kind: SubmissionKind;
  email: string;
  name?: string;
  message?: string;
  /** Ek alanlar (ör. yaş onayı); e-posta gövdesine satır satır yazılır. */
  details?: Record<string, string>;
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
 * Formu gönderir. `'sent'`: servis üzerinden iletildi. `'mail-app'`: servis tanımlı olmadığı için
 * e-posta uygulaması hazır bir mesajla açıldı; ziyaretçinin "Gönder"e basması gerekir.
 */
export const submitForm = async (data: Submission): Promise<'sent' | 'mail-app'> => {
  if (ENDPOINT) {
    await postJson(ENDPOINT, { ...data, subject: SUBJECTS[data.kind] });
    return 'sent';
  }
  window.location.href = mailtoFor(data);
  return 'mail-app';
};
