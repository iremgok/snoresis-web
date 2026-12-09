import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { ArrowUpRight, CircleCheck, FlaskConical, Mail, MapPin, Send, type LucideIcon } from 'lucide-react';
import { useLegal } from '../../context/legal';
import { useToast } from '../../context/toast';
import { PROJECT, SITE } from '../../data/site';
import { submitForm } from '../../lib/contact';
import { Field, TextAreaField } from '../ui/FormField';
import { TURNSTILE_SITE_KEY } from '../../lib/turnstile';
import { Turnstile } from '../ui/Turnstile';
import { SnoresisLoading } from '../ui/SnoresisLoading';

const CHANNELS: { icon: LucideIcon; label: string; value: ReactNode; href?: string; external?: boolean; accent: string }[] = [
  {
    icon: Mail,
    label: 'E-posta',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    accent: 'bg-brand/10 text-brand',
  },
  {
    icon: FlaskConical,
    label: 'Proje',
    value: PROJECT.affiliation,
    accent: 'bg-slate-500/10 text-slate-600',
  },
  {
    icon: MapPin,
    label: 'Adres',
    value: SITE.address,
    href: SITE.mapsUrl,
    external: true,
    accent: 'bg-violet/10 text-violet',
  },
];

type Form = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Form | 'captcha', string>>;

const EMPTY: Form = { name: '', email: '', message: '' };
const LABELS: Record<keyof Errors, string> = {
  name: 'Ad Soyad',
  email: 'E-posta',
  message: 'Mesaj',
  captcha: 'Robot doğrulaması',
};

const validate = (f: Form, token: string | null): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = 'Lütfen adınızı ve soyadınızı girin';
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Geçerli bir e-posta adresi girin';
  if (f.message.trim().length < 10) e.message = 'Mesajınız en az 10 karakter olmalı';
  if (TURNSTILE_SITE_KEY && !token) e.captcha = 'Lütfen robot olmadığınızı doğrulayın';
  return e;
};

const SEND_FAILED = 'Mesajınız gönderilemedi';

const ContactForm = () => {
  const { notify, notifyError } = useToast();
  const { openPolicy } = useLegal();
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail-app'>('idle');
  const [sentTo, setSentTo] = useState('');
  const [token, setToken] = useState<string | null>(null);
  // Her gönderimden sonra yeni doğrulama için Turnstile yeniden oluşturulur
  const [captchaKey, setCaptchaKey] = useState(0);
  // Bal küpü: insanlar görmez, botlar doldurur
  const [trap, setTrap] = useState('');

  const bind = (key: keyof Form) => ({
    name: key,
    value: form[key],
    error: errors[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    },
  });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form, token);
    setErrors(found);
    const keys = Object.keys(found) as (keyof Errors)[];
    if (keys.length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${keys[0]}"], [data-${keys[0]}]`)?.scrollIntoView({ block: 'center' });
      e.currentTarget.querySelector<HTMLElement>(`[name="${keys[0]}"]`)?.focus();
      const onlyCaptcha = keys.length === 1 && keys[0] === 'captcha';
      notify({
        tone: 'error',
        title: SEND_FAILED,
        message: onlyCaptcha
          ? 'Mesajınızı gönderebilmemiz için “Ben robot değilim” kutusunu işaretleyiniz.'
          : `Eksik ya da hatalı alanlar: ${keys.map((k) => LABELS[k]).join(', ')}. Lütfen işaretli alanları kontrol ediniz.`,
      });
      return;
    }
    setStatus('sending');
    const email = form.email.trim();
    try {
      // Bal küpü doluysa sunucu başarılı görünür ama hiçbir şey göndermez
      const result = await submitForm({
        kind: 'contact',
        name: form.name.trim(),
        email,
        message: form.message.trim(),
        token,
        website: trap,
      });
      setSentTo(email);
      setForm(EMPTY);
      setStatus(result);
    } catch (err) {
      setStatus('idle');
      // Token tek kullanımlıktır: hata sonrası yeniden doğrulama istenir
      setToken(null);
      setCaptchaKey((k) => k + 1);
      notifyError(err, SEND_FAILED, 'Mesajınız gönderilemedi. Lütfen internet bağlantınızı ve alanları kontrol ediniz.');
    }
  };

  if (status === 'sent' || status === 'mail-app') {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center py-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white">
          {status === 'sent' ? <CircleCheck size={32} /> : <Mail size={30} />}
        </span>
        <h3 className="mt-5 text-2xl font-bold text-ink">{status === 'sent' ? 'Mesajınız alındı!' : 'E-postanız hazır'}</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
          {status === 'sent' ? (
            <>
              Teşekkürler. En kısa sürede <span className="font-semibold text-ink">{sentTo}</span> adresinize dönüş
              yapacağız.
            </>
          ) : (
            <>
              E-posta uygulamanızda hazır bir mesaj açıldı; göndermek için <span className="font-semibold text-ink">Gönder</span>’e
              basın. Açılmadıysa <span className="font-semibold text-ink">{SITE.email}</span> adresine yazabilirsiniz.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setToken(null);
            setCaptchaKey((k) => k + 1);
            setStatus('idle');
          }}
          className="btn-ghost mt-6"
        >
          Yeni mesaj gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-busy={status === 'sending'} className="relative space-y-4">
      {status === 'sending' && <SnoresisLoading variant="overlay" label="Mesajınız gönderiliyor..." />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Ad Soyad" autoComplete="name" placeholder="Adınız Soyadınız" {...bind('name')} />
        <Field label="E-posta Adresi" type="email" autoComplete="email" placeholder="ornek@eposta.com" {...bind('email')} />
      </div>
      <TextAreaField label="Mesajınız" rows={5} placeholder="Size nasıl yardımcı olabiliriz?" {...bind('message')} />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />
      <Turnstile
        key={captchaKey}
        error={errors.captcha}
        onToken={(t) => {
          setToken(t);
          if (t && errors.captcha) setErrors((er) => ({ ...er, captcha: undefined }));
        }}
      />
      <div className="flex flex-col-reverse items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Bilgileriniz yalnızca size dönüş yapmak için kullanılır.{' '}
          <button type="button" onClick={() => openPolicy('kvkk')} className="cursor-pointer font-semibold text-ink hover:text-brand">
            KVKK Aydınlatma Metni
          </button>
        </p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary px-8 py-3.5">
          {status === 'sending' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Gönderiliyor…
            </>
          ) : (
            <>
              Gönder <Send size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export const ContactSection = () => (
  <section id="iletisim" className="py-24 md:py-32">
    <div className="container-x">
      <div className="max-w-2xl">
        <span className="eyebrow text-brand">
          <span className="h-px w-8 bg-brand" />
          Bize Ulaşın
        </span>
        <h2 className="section-title text-ink">Bizimle İletişime Geçin</h2>
        <p className="text-body mt-5 max-w-lg leading-relaxed text-slate-600">
          Proje, pilot çalışma ya da uygulama hakkında sorularınız mı var? Formu doldurun ya da doğrudan e-posta
          gönderin; size en kısa sürede dönüş yapalım.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-soft sm:p-8">
          <h3 className="text-xl font-bold text-ink">Mesaj Gönderin</h3>
          <p className="mt-1 mb-6 text-sm text-slate-500">Tüm alanların doldurulması gerekir.</p>
          <ContactForm />
        </div>

        <ul className="grid content-start gap-2 sm:gap-3">
          {CHANNELS.map(({ icon: Icon, label, value, href, external, accent }) => {
            const body = (
              <>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg sm:h-11 sm:w-11 sm:rounded-xl ${accent}`}>
                  <Icon size={20} className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">{label}</span>
                  <span className="mt-0.5 block font-display text-sm leading-snug font-semibold break-words text-ink tabular-nums sm:text-lg">
                    {value}
                  </span>
                </span>
              </>
            );
            const card = 'flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-soft sm:gap-4 sm:p-5';
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`group ${card} transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lift`}
                  >
                    {body}
                    <ArrowUpRight
                      size={18}
                      className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px] text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    />
                  </a>
                ) : (
                  <div className={card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);
