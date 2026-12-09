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
- **Formlar** (iletişim, “Haberdar Ol”, pilot başvurusu): `VITE_CONTACT_ENDPOINT` tanımlıysa (ör. Formspree) JSON olarak oraya gönderilir. Tanımlı değilse ziyaretçinin e-posta uygulaması `snoresis.app@gmail.com` adresine hazır bir mesajla açılır; başvurular kaybolmaz.
- **Gizlilik politikası:** Google Play, sitedeki politikanın uygulamadakiyle aynı olmasını bekler. Uygulamada `unified_consent_document.dart` veya `privacy_policy_sheet.dart` değişirse `src/data/privacy.ts`'i aynı anda güncelleyin. Health Connect veri türleri `AndroidManifest.xml`'deki izinlerle aynı olmalıdır.
- **Doğruluk iddiası:** pilotta referans oksimetreyle karşılaştırma tamamlanmadan sitede doğruluk yüzdesi yayımlamayın.
- Vercel ortam değişkenleri (yalnızca `/hesap-silme` için): `SUPABASE_URL`, `SUPABASE_ANON_KEY`.
- `/api/*` uçları `npm run dev` ile çalışmaz; yerelde `vercel dev` kullanın.

## Sayfalar

- `/gizlilik` — Gizlilik Politikası, KVKK ve Health Connect beyanı (Play Console ve Health Connect izin gerekçesi bu adresi kullanır)
- `/hesap-silme` — bulut sürümü için e-posta kodu ile hesap ve veri silme (mobil uygulamanın `delete-account` Edge Function'ını çağırır)
