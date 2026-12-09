# Snoresis — Web

Snoresis araştırma projesinin tanıtım sitesi: İzmir Bakırçay Üniversitesi Bilgisayar Mühendisliği — TÜBİTAK 2209-A Araştırma Projesi. Vite + React 19 + TypeScript + Tailwind CSS v4.

Snoresis bir araştırma prototipi ve kapalı pilottur: sitede **satış, sepet, fiyat, sipariş veya ödeme yoktur**. Cihaz SpO₂ ölçüp olası apneleri işaretlediği için tıbbi cihaz mevzuatı kapsamındaki izinler (CE, TİTCK / ÜTS) alınmadan satışa açılmamalıdır.

```bash
npm install
npm run dev       # geliştirme sunucusu
npm run build     # tip kontrolü + üretim derlemesi (dist/)
npm run lint      # oxlint
```

## Yapı

```
src/
  data/site.ts          İletişim, proje / veri sorumlusu bilgisi, etik kurul durumu, menü
  data/products.ts      Tek cihaz (parmak modülü + bilek ünitesi) ve renk kartelası
  data/faq.ts           SSS
  data/legal.ts         KVKK aydınlatma (web formları), kullanım koşulları, çerez politikası
  data/privacy.ts       /gizlilik — uygulamadaki aydınlatma metniyle birebir aynı tutulur
  components/sections/  Hero, Hakkımızda, Cihaz, Özellikler, Uygulama, Pilot Çalışma, SSS, İletişim
  components/ui/        Logo, cihaz çizimi (DeviceArt), uygulama ekranı (PhoneMockup), modal
```

## Yayın öncesi / bakım

- **Etik kurul:** onay alındığında `src/data/site.ts` → `PROJECT.ethicsStatus` metnini karar tarihi ve sayısıyla güncelleyin.
- **Formlar** (iletişim, “Haberdar Ol”, pilot başvurusu) `/api/contact` üzerinden doğrudan `snoresis.app@gmail.com` adresine e-posta olarak gönderilir (Gmail SMTP). “Ben robot değilim” kutusu Cloudflare Turnstile'dır ve token sunucuda doğrulanır. Anahtarlar girilmemişse form gönderilmez ve ziyaretçiye e-posta adresine doğrudan yazması söylenir (e-posta uygulaması açılmaz).
  - `GMAIL_USER` = `snoresis.app@gmail.com`, `GMAIL_APP_PASSWORD` = Google hesabı › Güvenlik › 2 Adımlı Doğrulama › Uygulama şifreleri ile oluşturulan 16 haneli şifre (normal Gmail şifresi değil).
  - `VITE_TURNSTILE_SITE_KEY` (herkese açık) ve `TURNSTILE_SECRET_KEY` (gizli): Cloudflare panosu › Turnstile › Add widget, alan adları `snoresis.vercel.app` ve `snoresis-web.vercel.app`. `npm run dev`'de Cloudflare'in test anahtarı otomatik kullanılır.
- **Gizlilik politikası:** Google Play, sitedeki politikanın uygulamadakiyle aynı olmasını bekler. Uygulamada `unified_consent_document.dart` veya `privacy_policy_sheet.dart` değişirse `src/data/privacy.ts`'i aynı anda güncelleyin. Health Connect veri türleri `AndroidManifest.xml`'deki izinlerle aynı olmalıdır.
- **Doğruluk iddiası:** pilotta referans oksimetreyle karşılaştırma tamamlanmadan sitede doğruluk yüzdesi yayımlamayın.
- Vercel ortam değişkenleri: formlar için yukarıdaki dört değişken; `/hesap-silme` için `SUPABASE_URL`, `SUPABASE_ANON_KEY`.
- `/api/*` uçları `npm run dev` ile çalışmaz; yerelde `vercel dev` kullanın.

## Sayfalar

- `/gizlilik` — Gizlilik Politikası, KVKK ve Health Connect beyanı (Play Console ve Health Connect izin gerekçesi bu adresi kullanır)
- `/hesap-silme` — bulut sürümü için e-posta kodu ile hesap ve veri silme (mobil uygulamanın `delete-account` Edge Function'ını çağırır)
