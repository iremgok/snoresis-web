// POST /api/contact — iletişim, "Haberdar Ol" ve pilot başvuru formları
//
//   { kind, email, name?, message?, details?, token, website }
//
// 1. Bal küpü (website) doluysa bot sayılır: başarılı görünür, hiçbir şey gönderilmez.
// 2. Cloudflare Turnstile token'ı sunucuda doğrulanır ("Ben robot değilim").
// 3. Mesaj Gmail SMTP ile proje adresine gönderilir; "Yanıtla" ziyaretçinin adresine gider.
//
// Ortam: TURNSTILE_SECRET_KEY, GMAIL_USER (snoresis.app@gmail.com),
//        GMAIL_APP_PASSWORD (Google hesabı > Güvenlik > Uygulama şifreleri; 2 adımlı doğrulama gerekir).
// Eksikse 503 döner; site bu durumda ziyaretçinin e-posta uygulamasını açar.

import nodemailer from 'nodemailer';
import { json, readJson } from './_lib/http.js';

type Kind = 'contact' | 'notify' | 'pilot';

interface Body {
  kind?: string;
  email?: string;
  name?: string;
  message?: string;
  details?: Record<string, unknown>;
  token?: string;
  website?: string;
}

const SUBJECTS: Record<Kind, string> = {
  contact: 'Snoresis — İletişim formu',
  notify: 'Snoresis — Haberdar ol',
  pilot: 'Snoresis — Pilot çalışma başvurusu',
};

/** Yalnızca bilinen ek alanlar e-postaya yazılır. */
const DETAIL_KEYS = ['18 yaşını doldurdum', 'Android telefonum var'];

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

/** Kontrol karakterlerini (satır sonları dahil, `keep` hariç) boşlukla değiştirir. */
const stripControl = (v: string, keep = '') =>
  Array.from(v, (c) => {
    const n = c.charCodeAt(0);
    return (n < 32 || n === 127) && !keep.includes(c) ? ' ' : c;
  }).join('');

/** Tek satır: başlık enjeksiyonuna karşı satır sonları atılır, uzunluk sınırlanır. */
const oneLine = (v: unknown, max: number) =>
  typeof v === 'string' ? stripControl(v).replace(/ {2,}/g, ' ').trim().slice(0, max) : '';

/** Çok satırlı mesaj: yalnızca satır sonu ve sekme korunur. */
const multiLine = (v: unknown, max: number) =>
  typeof v === 'string' ? stripControl(v.replace(/\r\n?/g, '\n'), '\n\t').trim().slice(0, max) : '';

const clientIp = (req: Request) => req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined;

const verifyTurnstile = async (secret: string, token: string, ip?: string) => {
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(10_000),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  return data?.success === true;
};

export async function POST(req: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!secret || !user || !pass) return json(503, { error: 'not_configured' });

  const body = await readJson<Body>(req);
  if (!body) return json(400, { error: 'invalid_body' });

  // Bot: başarılı görünür, gönderilmez.
  if (body.website) return json(200, { ok: true });

  const kind = body.kind as Kind;
  if (!(kind in SUBJECTS)) return json(400, { error: 'invalid_kind' });

  const email = oneLine(body.email, 200);
  const name = oneLine(body.name, 100);
  const message = multiLine(body.message, 3000);
  if (!EMAIL_RE.test(email)) return json(400, { error: 'invalid_email' });
  if (kind !== 'notify' && name.length < 3) return json(400, { error: 'invalid_name' });
  if (kind === 'contact' && message.length < 10) return json(400, { error: 'invalid_message' });

  const token = oneLine(body.token, 4096);
  if (!token) return json(403, { error: 'captcha_required' });
  try {
    if (!(await verifyTurnstile(secret, token, clientIp(req)))) return json(403, { error: 'captcha_failed' });
  } catch {
    return json(502, { error: 'captcha_unavailable' });
  }

  const details = DETAIL_KEYS.flatMap((k) => {
    const v = oneLine(body.details?.[k], 20);
    return v ? [`${k}: ${v}`] : [];
  });

  const text = [
    name && `Ad Soyad: ${name}`,
    `E-posta: ${email}`,
    ...details,
    message && `\n${message}`,
    `\n— snoresis-web formu (${new Date().toISOString()})`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await transport.sendMail({
      from: { name: 'Snoresis Web', address: user },
      to: user,
      replyTo: name ? { name, address: email } : email,
      subject: name ? `${SUBJECTS[kind]} · ${name}` : SUBJECTS[kind],
      text,
    });
  } catch {
    return json(502, { error: 'send_failed' });
  }

  return json(200, { ok: true });
}
