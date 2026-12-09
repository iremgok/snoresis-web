import { useState, type FormEvent, type ReactNode } from 'react';
import {
  BellRing,
  CircleCheck,
  ClipboardList,
  FileSignature,
  Mail,
  MoonStar,
  PackageOpen,
  ShieldCheck,
  Send,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import { useLegal } from '../../context/legal';
import { useToast } from '../../context/toast';
import { PROJECT } from '../../data/site';
import { submitForm, type SubmissionKind } from '../../lib/contact';
import { Field, TextAreaField } from '../ui/FormField';
import { SnoresisLoading } from '../ui/SnoresisLoading';
import { TURNSTILE_SITE_KEY } from '../../lib/turnstile';
import { Turnstile } from '../ui/Turnstile';

const ELIGIBILITY = [
  '18 yaşını doldurmuş olmak',
  'Android 8.0 veya üzeri bir telefon kullanmak',
  'Birkaç gece cihazı takarak uyumayı kabul etmek',
  'Gönüllü onam formunu okuyup imzalamak',
];

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardList, title: 'Başvuru', text: 'Formu doldurursunuz; uygunluğunuzu değerlendirip size e-postayla döneriz.' },
  {
    icon: FileSignature,
    title: 'Bilgilendirme ve onam',
    text: 'Çalışma size anlatılır; soru sorabilirsiniz. Gönüllü onam formu imzalanmadan hiçbir ölçüm yapılmaz.',
  },
  {
    icon: MoonStar,
    title: 'Ölçüm geceleri',
    text: 'Cihazı ve uygulamayı evinizde kullanırsınız; ölçümler referans bir oksimetreyle karşılaştırılır.',
  },
  {
    icon: PackageOpen,
    title: 'Tamamlama',
    text: 'Cihazı iade edersiniz. Araştırma verisi adınız olmadan, yalnızca katılımcı kodunuzla kullanılır.',
  },
];

type Errors = Partial<Record<'name' | 'email' | 'adult' | 'consent' | 'captcha', string>>;

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v.trim());

const SignupForm = () => {
  const { notify, notifyError } = useToast();
  const { openPolicy } = useLegal();
  const [mode, setMode] = useState<Extract<SubmissionKind, 'notify' | 'pilot'>>('notify');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [adult, setAdult] = useState(false);
  const [android, setAndroid] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail-app'>('idle');
  // Bal küpü: insanlar görmez, botlar doldurur
  const [trap, setTrap] = useState('');
  const [token, setToken] = useState<string | null>(null);
  // Her gönderimden sonra yeni doğrulama için Turnstile yeniden oluşturulur
  const [captchaKey, setCaptchaKey] = useState(0);
  const renewCaptcha = () => {
    setToken(null);
    setCaptchaKey((k) => k + 1);
  };

  const pilot = mode === 'pilot';

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: Errors = {};
    if (pilot && name.trim().length < 3) found.name = 'Lütfen adınızı ve soyadınızı girin';
    if (!isEmail(email)) found.email = 'Geçerli bir e-posta adresi girin';
    if (pilot && !adult) found.adult = 'Pilot çalışmaya yalnızca 18 yaşını doldurmuş gönüllüler katılabilir';
    if (!consent) found.consent = 'Devam etmek için aydınlatma metnini onaylayın';
    if (TURNSTILE_SITE_KEY && !token) found.captcha = 'Lütfen robot olmadığınızı doğrulayın';
    setErrors(found);
    if (Object.keys(found).length) {
      notify({ tone: 'error', title: 'Form gönderilemedi', message: 'Lütfen işaretli alanları kontrol ediniz.' });
      return;
    }
    setStatus('sending');
    try {
      const result = await submitForm(
        pilot
          ? {
              kind: 'pilot',
              name: name.trim(),
              email: email.trim(),
              message: note.trim() || undefined,
              details: { '18 yaşını doldurdum': 'Evet', 'Android telefonum var': android ? 'Evet' : 'Hayır' },
              token,
              website: trap,
            }
          : {
              kind: 'notify',
              email: email.trim(),
              message: 'Snoresis ile ilgili gelişmelerden haberdar olmak istiyorum.',
              token,
              website: trap,
            },
      );
      setStatus(result);
    } catch (err) {
      setStatus('idle');
      renewCaptcha();
      notifyError(err, 'Form gönderilemedi', 'Bağlantınızı kontrol edip tekrar deneyiniz.');
    }
  };

  const reset = () => {
    renewCaptcha();
    setStatus('idle');
    setName('');
    setNote('');
    setConsent(false);
  };

  if (status === 'sent' || status === 'mail-app') {
    return (
      <div role="status" className="flex flex-col items-center justify-center py-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white">
          {status === 'sent' ? <CircleCheck size={32} /> : <Mail size={30} />}
        </span>
        <h3 className="mt-5 text-2xl font-bold text-ink">
          {status === 'sent' ? (pilot ? 'Başvurunuz alındı!' : 'Listeye eklendiniz!') : 'E-postanız hazır'}
        </h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
          {status === 'sent' ? (
            pilot ? (
              <>Başvurunuzu değerlendirip <span className="font-semibold text-ink">{email.trim()}</span> adresinden size döneceğiz.</>
            ) : (
              <>Gelişmeleri <span className="font-semibold text-ink">{email.trim()}</span> adresine bildireceğiz.</>
            )
          ) : (
            <>
              E-posta uygulamanızda hazır bir mesaj açıldı. Göndermek için <span className="font-semibold text-ink">Gönder</span>’e
              basmayı unutmayın. Açılmadıysa{' '}
              <a href={`mailto:${PROJECT.email}`} className="font-semibold text-brand">
                {PROJECT.email}
              </a>{' '}
              adresine yazabilirsiniz.
            </>
          )}
        </p>
        <button type="button" onClick={reset} className="btn-ghost mt-6">
          Yeni form
        </button>
      </div>
    );
  }

  const tab = (value: typeof mode, label: string, Icon: LucideIcon) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === value}
      onClick={() => {
        setMode(value);
        setErrors((er) => (er.captcha ? { captcha: er.captcha } : {}));
      }}
      className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition sm:text-sm ${
        mode === value ? 'bg-white text-ink shadow-soft' : 'text-slate-500 hover:text-ink'
      }`}
    >
      <Icon size={15} /> {label}
    </button>
  );

  const check = (checked: boolean, onChange: (v: boolean) => void, label: ReactNode, error?: string) => (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-[0.82rem] leading-relaxed text-slate-600">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--color-brand)]"
        />
        <span>{label}</span>
      </label>
      {error && <p className="mt-1 pl-7 text-xs text-rose-500">{error}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate aria-busy={status === 'sending'} className="relative space-y-4">
      {status === 'sending' && <SnoresisLoading variant="overlay" label="Gönderiliyor..." />}
      <div role="tablist" aria-label="Form türü" className="flex gap-1 rounded-full bg-mist p-1">
        {tab('notify', 'Haberdar Ol', BellRing)}
        {tab('pilot', 'Pilot Çalışmaya Katıl', UserCheck)}
      </div>
      <p className="text-sm text-slate-500">
        {pilot
          ? 'Başvurunuz bir ön kayıttır; katılım, bilgilendirme görüşmesi ve onam formu imzası ile kesinleşir.'
          : 'Yalnızca e-postanızı bırakın; uygulama yayımlandığında ve projede önemli bir gelişme olduğunda haber verelim.'}
      </p>

      {pilot && (
        <Field
          label="Ad Soyad"
          name="name"
          autoComplete="name"
          placeholder="Adınız Soyadınız"
          value={name}
          error={errors.name}
          onChange={(e) => setName(e.target.value)}
        />
      )}
      <Field
        label="E-posta Adresi"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="ornek@eposta.com"
        value={email}
        error={errors.email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {pilot && (
        <>
          <TextAreaField
            label="Notunuz (isteğe bağlı)"
            rows={3}
            maxLength={500}
            placeholder="Sorularınız ya da uygun olduğunuz zamanlar. Lütfen sağlık bilgisi yazmayın."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="space-y-2.5 rounded-2xl border border-line bg-paper p-3.5">
            {check(adult, setAdult, '18 yaşını doldurdum.', errors.adult)}
            {check(android, setAndroid, 'Android telefonum var.')}
          </div>
        </>
      )}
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
      {check(
        consent,
        setConsent,
        <>
          Bilgilerimin {pilot ? 'başvurumun değerlendirilmesi' : 'gelişmelerin bildirilmesi'} amacıyla işlenmesine ilişkin{' '}
          <button type="button" onClick={() => openPolicy('kvkk')} className="cursor-pointer font-semibold text-ink hover:text-brand">
            KVKK Aydınlatma Metni
          </button>
          ’ni okudum.
        </>,
        errors.consent,
      )}
      <Turnstile
        key={captchaKey}
        error={errors.captcha}
        onToken={(t) => {
          setToken(t);
          if (t && errors.captcha) setErrors((er) => ({ ...er, captcha: undefined }));
        }}
      />
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full py-3.5">
        {pilot ? (
          <>
            Başvuruyu Gönder <Send size={16} />
          </>
        ) : (
          <>
            Haberdar Ol <BellRing size={16} />
          </>
        )}
      </button>
    </form>
  );
};

export const PilotSection = () => (
  <section id="pilot" className="bg-mist py-24 md:py-28" aria-labelledby="pilot-title">
    <div className="container-x">
      <div className="max-w-2xl">
        <span className="eyebrow text-brand">
          <span className="h-px w-8 bg-brand" />
          Pilot Çalışma
        </span>
        <h2 id="pilot-title" className="section-title text-ink">
          Gönüllü olarak katılın
        </h2>
        <p className="text-body mt-4 max-w-lg leading-relaxed text-slate-600">
          Snoresis’i satmıyoruz; önce doğru çalıştığını göstermek istiyoruz. Kapalı pilot çalışmada cihazın ölçümlerini
          gönüllülerle, referans bir oksimetreyle karşılaştırıyoruz. Katılım ücretsizdir ve dilediğiniz an
          ayrılabilirsiniz.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <div className="space-y-6">
          <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-soft sm:p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
              <UserCheck size={19} className="text-brand" /> Kimler katılabilir?
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-slate-600">
              {ELIGIBILITY.map((e) => (
                <li key={e} className="flex gap-2.5">
                  <CircleCheck size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-3.5 text-xs leading-relaxed text-slate-500">
              Kesin katılım ve dışlanma ölçütleri gönüllü onam formunda yer alır; başvurunuz sonrasında size iletilir.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-soft sm:p-7">
            <h3 className="text-lg font-bold text-ink">Süreç nasıl işliyor?</h3>
            <ol className="mt-4 space-y-4">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex gap-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block font-display text-sm font-semibold text-ink">
                      {i + 1}. {title}
                    </span>
                    <span className="text-body mt-0.5 block text-sm leading-relaxed text-slate-500">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[1.75rem] border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
            <h3 className="flex items-center gap-2 text-base font-bold text-ink">
              <ShieldCheck size={18} className="text-emerald-600" /> Etik kurul onaylı
            </h3>
            <p className="text-body mt-2 text-sm leading-relaxed text-slate-600">{PROJECT.ethicsStatus}</p>
            <p className="text-body mt-2 text-sm leading-relaxed text-slate-600">
              Gönüllü onam formu; çalışmanın amacını, ne kadar süreceğini, hangi verilerin nasıl ve ne kadar süre
              saklanacağını ve haklarınızı açıklar. İmzalamadan önce size verilir; sorularınızı sorabilir, dilediğiniz an
              gerekçe göstermeden çalışmadan ayrılabilirsiniz.
            </p>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-soft sm:p-8 lg:sticky lg:top-24 lg:self-start">
          <SignupForm />
        </div>
      </div>
    </div>
  </section>
);
