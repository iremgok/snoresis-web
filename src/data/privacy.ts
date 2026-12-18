import type { PolicyBlock } from '../types';
import { MEDICAL_DISCLAIMER } from './legal';
import { PROJECT } from './site';

// Snoresis mobil uygulaması + web sitesi Gizlilik Politikası (/gizlilik).
// Google Play "Sağlık Uygulamaları" beyanı ve Health Connect izin gerekçesi bu sayfayı açar
// (uygulama: PermissionsRationaleActivity / AppConstants.privacyPolicyUri).
//
// Uygulamaya ait bölümler, uygulamadaki son metinle birebir aynıdır:
//   snoresis_app/lib/presentation/widgets/privacy/unified_consent_document.dart (aydınlatma, sürüm 1.0.0 / 1.0.1)
//   snoresis_app/lib/presentation/widgets/profile/privacy_policy_sheet.dart (gizlilik politikası)
// Uygulamada metin değişirse burayı da aynı anda güncelleyin. Health Connect veri türleri,
// uygulamanın AndroidManifest.xml'indeki izinlerle birebir aynı tutulmalıdır.

export const PRIVACY_UPDATED = '2026-12-18';

/** Uygulamadaki aydınlatma metni sürümleri (HealthDataConsent.displayVersion). */
export const CONSENT_VERSIONS = 'Pilot sürümü 1.1.0 · Bulut sürümü 1.1.1';

/** Uygulamadaki "Yasal Uyarı: Tıbbi Cihaz Değildir" metni (UnifiedConsentDocument.medicalDeviceNotice). */
export const MEDICAL_DEVICE_NOTICE =
  'Snoresis uygulaması ve Snoresis cihazı (parmak modülü + bilek ünitesi), 2017/745 sayılı AB Tıbbi Cihaz Tüzüğü (MDR) ve Tıbbi Cihaz Yönetmeliği kapsamında tescilli bir tıbbi cihaz DEĞİLDİR; bir araştırma prototipidir. Uygulama tanı koymaz, tedavi önermez ve polisomnografi (uyku testi) yerine geçmez; ürettiği skorlar yalnızca ön tarama ve kişisel takip amaçlıdır. Sağlık durumunuzla ilgili kararlar için mutlaka bir hekime danışın. Uygulama acil yardım aracı değildir: acil bir durumda uygulamaya güvenmeyin, 112’yi arayın.';

/** Health Connect'ten okunan veri türleri (yalnızca okuma; yazma izni istenmez). */
export const HEALTH_CONNECT_TYPES: { type: string; permission: string; purpose: string }[] = [
  {
    type: 'Oksijen satürasyonu (SpO₂)',
    permission: 'android.permission.health.READ_OXYGEN_SATURATION',
    purpose:
      'Gece boyunca kandaki oksijen düşüşlerini (desatürasyon) tespit etmek, uyku raporunda göstermek ve son 7 günün SpO₂ özetini hazırlamak.',
  },
  {
    type: 'Kalp atış hızı (nabız)',
    permission: 'android.permission.health.READ_HEART_RATE',
    purpose: 'Olası apne olaylarına eşlik eden nabız değişimlerini analiz etmek ve uyku raporunda göstermek.',
  },
  {
    type: 'Uyku oturumları ve evreleri',
    permission: 'android.permission.health.READ_SLEEP',
    purpose:
      'Uyku süresini ve evrelerini, ölçümleri doğru gece ile eşleştirmek ve uyku kalitesi skorunu hesaplamak için kullanmak.',
  },
  {
    type: 'Arka planda okuma (isteğe bağlı)',
    permission: 'android.permission.health.READ_HEALTH_DATA_IN_BACKGROUND',
    purpose:
      'Yukarıdaki verileri uygulama ekranda değilken de okuyarak uyku raporunu güncel tutmak. İzin vermezseniz okuma yalnızca uygulama açıkken yapılır.',
  },
];

export interface PrivacySection extends PolicyBlock {
  id: string;
  heading: string;
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'veri-sorumlusu',
    heading: '1. Veri Sorumlusu',
    paragraphs: [
      `Bu politika; Snoresis mobil uygulaması, Snoresis cihazı (parmak modülü + bilek ünitesi) ve bu web sitesi için geçerlidir. Veri sorumlusu, Snoresis araştırma projesinin yürütücüsü ${PROJECT.dataControllerName}’tür (${PROJECT.dataControllerAffiliation}). İletişim: ${PROJECT.email}.`,
      'Snoresis bir şirket değil, bir araştırma projesidir; cihaz satılmaz ve kapalı pilot çalışmada gönüllülerle test edilmektedir.',
    ],
  },
  {
    id: 'amac',
    heading: '2. Amaç ve Hukuki Sebep',
    paragraphs: [
      'Kişisel verileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında yalnızca uyku apnesi ön taraması, gece takibi, kritik durum uyarıları ve talep ettiğiniz takip özeti (PDF) için işlenir. Sağlık verileri özel nitelikli kişisel veridir ve yalnızca uygulamada ayrıca verdiğiniz açık rızaya (KVKK m.6) dayanılarak işlenir. Verileriniz reklam, profilleme veya otomatik karar alma amacıyla kullanılmaz ve satılmaz. KVKK m.11 kapsamındaki haklarınızı (bilgi talebi, düzeltme, silme, dışa aktarma) dilediğiniz zaman Hesabım ekranından kullanabilirsiniz.',
    ],
  },
  {
    id: 'saglik-verileri',
    heading: '3. İşlenen Sağlık Verileri',
    paragraphs: [
      'Kan oksijen satürasyonu (SpO2), kalp atış hızı, atımlar arası süre, bilek hareketi, olası apne / oksijen düşüşü olayları ve süreleri, uyku süresi ile tarama anketindeki yaş, boy, kilo, boyun çevresi ve alışkanlık bilgileriniz işlenir. Snoresis cihazı SpO2 ve nabzı optik sensörün fotopletismografi (PPG) sinyalinden cihaz içinde hesaplar; telefona yalnızca SpO2, nabız, sinyal kalitesi, hareket, sensörün parmakta olup olmadığı, pil ve düğme / alarm durumu gönderilir (ham PPG sinyali gönderilmez). Bu veriler KVKK m.6 uyarınca özel nitelikli kişisel veridir ve şu amaçlarla kullanılır:',
    ],
    list: [
      'SpO2 ve nabzın gece boyunca izlenmesi,',
      'Olası apne, hipopne ve oksijen düşüşü olaylarının tespiti; tahmini AHİ / ODİ ve risk skoru,',
      'Düşük SpO2 durumunda sizi kademeli olarak uyarmak,',
      'Talep ettiğinizde hekiminizle paylaşacağınız takip özetini (PDF) oluşturmak,',
      'Uyku günlüğünüzle ilişkinin yalnızca cihazınızda analizi,',
      'Bir araştırma çalışmasına katıldıysanız, cihazın ölçüm doğruluğunun referans oksimetreyle karşılaştırılması.',
    ],
  },
  {
    id: 'saklama',
    heading: '4. Saklama Yeri ve Süresi',
    paragraphs: [
      'Pilot sürümü: Tüm ölçümler ve analizler yalnızca telefonunuzda, anahtarı telefonun güvenli donanımında (Android Keystore / iOS Keychain) duran şifrelemeyle saklanır ve cihaz yedeğine dahil edilmez. Bu sürümde hesap, sunucu veya bulut eşitleme yoktur: uygulama hiçbir veriyi kendiliğinden telefonunuzun dışına göndermez. Dakikalık ölçüm kaydı 24 saat, ayrıntılı gece kaydı (saniyelik SpO2 / nabız dahil) son 30 gece tutulur; gece özetleri siz silene kadar cihazda kalır. “Tüm Verileri Sil” ile veya uygulamayı kaldırdığınızda tüm veriler silinir. Bir araştırma çalışmasına katıldıysanız ve imzaladığınız onam formu bunu kapsıyorsa, araştırmacı bir gecenin saniyelik SpO2 / nabız ölçümlerini adınız olmadan, yalnızca katılımcı kodunuzla, kablo veya Bluetooth ile araştırma bilgisayarına aktarabilir; bu aktarım yalnızca Hesabım > “Araştırma Verisini Dışa Aktar” ile elle yapılır ve onam formundaki saklama süresi geçerlidir.',
      'Bulut sürümü (hesaplı sürüm): Tüm ölçümler ve analizler telefonunuzda, anahtarı telefonun güvenli donanımında (Android Keystore / iOS Keychain) duran şifrelemeyle saklanır ve cihaz yedeğine dahil edilmez. Dakikalık ölçüm kaydı 24 saat, ayrıntılı gece kaydı son 30 gece tutulur; gece özetleri siz silene kadar cihazda kalır. Yalnızca “Bulut eşitleme”ye ayrıca açık rıza verirseniz gece özeti (tahmini AHİ / ODİ ve olay zamanları) şifreli bağlantıyla yurt dışındaki sunucuya yedeklenir. Doktor raporunu oluştururken her seferinde ayrıca sorulur: “QR bağlantılı” seçerseniz raporun PDF kopyası (adınız, tarama bilgileriniz ve raporda yer alan sağlık verileriniz, uyku evresi yüzdeleri dahil) aynı sunucuda yalnızca hesabınıza ait özel bir alana yüklenir ve raporun sağ üstüne bu kopyayı açan, 30 gün geçerli bir QR eklenir; QR’a sahip olan herkes raporu bu süre içinde açabilir. “Yalnızca cihazda” seçerseniz rapor telefonunuzdan çıkmaz. Ham ölçüm, konum ve ses hiçbir koşulda gönderilmez. “Tüm Verileri Sil” / “Hesabımı Sil” ile veriler silinir; yüklenen raporlar “Hesabımı Sil” ile silinir.',
    ],
  },
  {
    id: 'bluetooth',
    heading: '5. Bluetooth (BLE)',
    paragraphs: [
      'Snoresis cihazından veri almak, cihazı eşleştirmek ve hatırlanan cihaza açılışta otomatik bağlanmak için Bluetooth izni kullanılır. Cihaz ilk bağlantıda telefonunuzla güvenli olarak eşleştirilir; sağlık verisi ve alarm komutları yalnızca şifreli Bluetooth bağlantısı üzerinden iletilir.',
    ],
  },
  {
    id: 'mikrofon',
    heading: '6. Mikrofon / Horlama Analizi',
    paragraphs: [
      'Horlama analizi için mikrofon yalnızca “Mikrofon / horlama analizi” izniniz varken ve siz kapatmadıysanız dinlenir. İzin verdiyseniz mikrofon otomatik gece modunda kendiliğinden açılır: Snoresis cihazı bağlı ve parmağınız sensördeyken (18:00–10:00) başlar, parmağınızı çıkardıktan 5 dakika sonra ya da sabah 10:00’da kapanır; açıkken bildirim çubuğunda bildirim görünür. Ses 1 saniyelik pencerelerde anlık olarak sayısal özniteliklere (ses enerjisi, frekans dağılımı) dönüştürülür ve hemen atılır: ses hiçbir aşamada kaydedilmez, saklanmaz ve gönderilmez. Aynı odada uyuyan biri varsa mikrofon onun sesini de anlık olarak işleyebilir; lütfen kendisini bilgilendirin. Horlamadan yalnızca süre, gecenin yüzdesi ve yaklaşık ses düzeyi (desibel) sayıları saklanır ve Sabah Raporu’nda gösterilir.',
    ],
  },
  {
    id: 'acil-durum',
    heading: '7. Acil Durum Kişisi ve Konum',
    paragraphs: [
      'Tanımladığınız acil durum kişisinin adı ve telefon numarası yalnızca telefonunuzda şifreli saklanır. Bu kişiyi önceden bilgilendirmek ve onayını almak sizin sorumluluğunuzdadır. İkinci kademe alarmı süresi içinde susturmazsanız uygulama, bu kişiye gönderilmek üzere WhatsApp’ta hazır bir mesaj açar; mesaj WhatsApp üzerinden iletildiği için numara ve metin WhatsApp’ın (Meta) kendi koşullarına tabidir. Mesaj yalnızca alarm türünü, saatini ve izin verdiyseniz konum bağlantısını içerir; SpO2, nabız gibi sağlık değerlerini içermez. Konumunuz yalnızca o an, bir kez alınır; uygulamada saklanmaz ve sürekli izlenmez. Bazı Android sürümlerinde Bluetooth taraması için de konum izni gerekir.',
    ],
  },
  {
    id: 'bildirimler',
    heading: '8. Bildirimler ve Telefon Kullanım Saatleri',
    paragraphs: [
      'Kritik SpO2 uyarılarını uyurken de fark edebilmeniz için yüksek sesli, uzun titreşimli bildirimler gönderilir; tercihlerinizi cihaz ayarlarından değiştirebilirsiniz. Android’de gerçek uyku aralığınızı belirleyebilmek için gece boyunca telefon ekranının açılma / kapanma saatleri (içerik veya kullandığınız uygulamalar değil, yalnızca zaman) cihazda işlenir ve cihaz dışına çıkmaz.',
    ],
  },
  {
    id: 'health-connect',
    heading: '9. Health Connect Verileri',
    paragraphs: [
      'Android’de, izin vermeniz hâlinde Snoresis, Google Health Connect’ten aşağıdaki veri türlerini yalnızca OKUR. Uygulama Health Connect’e veri yazmaz, silmez veya değiştirmez. Her veri türü için izin ayrı ayrı istenir; vermediğiniz izinler olmadan da uygulamanın diğer özellikleri çalışır.',
      'Samsung Health gibi uygulamaların Health Connect’e yazdığı uyku oturumları / evreleri, SpO2 ölçümleri ve uyku sırasındaki nabız okunur (en fazla son 30 gün). Health Connect’in “arka planda erişim” iznini de verirseniz aynı veriler, uygulama ekranda değilken de okunur; bu izin isteğe bağlıdır, vermezseniz okuma yalnızca uygulama açıkken yapılır.',
      'Health Connect’ten alınan veriler yalnızca size uyku apnesi risk analizi ve kişisel uyku raporu sunmak için kullanılır. Bu veriler reklam, pazarlama, kredi değerlendirmesi veya veri madenciliği amacıyla kullanılmaz, satılmaz ve veri aracılarıyla paylaşılmaz.',
      'Snoresis’in Health Connect’ten aldığı bilgileri kullanımı ve başka uygulamalara aktarımı, Sınırlı Kullanım (Limited Use) şartları dâhil olmak üzere Health Connect İzinleri politikasına uygundur.',
      'İzinleri istediğiniz zaman Android Ayarlar > Health Connect > Uygulama izinleri > Snoresis yolundan veya uygulamada Hesabım > Gizlilik ve KVKK İzinleri bölümünden geri alabilirsiniz. İzin geri alındığında yeni veri okunmaz; daha önce oluşturulmuş gece kayıtları siz silene kadar “Saklama Yeri ve Süresi” bölümündeki kurallara göre kalır.',
    ],
  },
  {
    id: 'paylasim',
    heading: '10. Paylaşım ve Reklam Yasağı',
    paragraphs: [
      'Sağlık verileriniz reklam, pazarlama veya veri madenciliği amacıyla kullanılmaz ve üçüncü taraflara satılmaz. Yalnızca sizin eyleminizle aktarılır: PDF özetini hekiminizle paylaşmanız veya acil durum kişinize WhatsApp üzerinden gönderdiğiniz, sağlık değeri içermeyen uyarı mesajı.',
      'Bulut sürümünde QR bağlantılı rapor seçtiğinizde, bağlantıya / QR’a sahip olan herkes raporu bağlantı geçerli olduğu sürece açabilir; QR’ı yalnızca hekiminizle paylaşın.',
    ],
  },
  {
    id: 'web-sitesi',
    heading: '11. Web Sitesi',
    paragraphs: [
      'Web sitesindeki iletişim, “Haberdar Ol” ve pilot başvuru formlarına yazdığınız ad, e-posta ve mesaj yalnızca size yanıt vermek, gelişmeleri bildirmek ve başvurunuzu değerlendirmek için kullanılır; ayrıntılar KVKK Aydınlatma Metni’ndedir. Sitede satış, sipariş veya ödeme yoktur.',
      'Site analitik, reklam veya pazarlama çerezi kullanmaz; tarayıcınızda yalnızca çerez bilgilendirmesini gördüğünüz bilgisi saklanır. Yazı tipleri sitenin kendi sunucusundan yüklenir. Formlardaki robot doğrulaması için yalnızca form ekrana geldiğinde Cloudflare Turnstile yüklenir; reklam veya izleme amacıyla kullanılmaz.',
    ],
  },
  {
    id: 'riza',
    heading: '12. Rızanın Geri Alınması',
    paragraphs: [
      'Verdiğiniz her açık rızayı dilediğiniz zaman Hesabım > Gizlilik ve KVKK İzinleri bölümünden tek tek geri alabilirsiniz. Sağlık verisi rızası geri alındığında cihaz bağlantısı ve veri akışı derhal durdurulur. Rıza vermemeniz uygulamanın rehber ve anket bölümlerini kullanmanıza engel değildir.',
    ],
  },
  {
    id: 'haklariniz',
    heading: '13. KVKK m.11 Kapsamındaki Haklarınız',
    paragraphs: [
      `Verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı üçüncü kişileri bilme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Açık rızanızı dilediğiniz zaman geri alabilirsiniz. Başvurularınızı ${PROJECT.email} adresine iletebilirsiniz; talebiniz en geç 30 gün içinde ücretsiz sonuçlandırılır.`,
    ],
  },
  {
    id: 'hesap-silme',
    heading: '14. Hesap ve Veri Silme',
    paragraphs: [
      'Pilot sürümünde hesap yoktur; uygulamadaki “Tüm Verileri Sil” ile veya uygulamayı kaldırarak tüm verilerinizi silebilirsiniz. Bulut sürümünde hesabınızı, bulut yedeğinizi ve QR bağlantılı yüklenen raporlarınızı uygulamada “Hesabımı Sil” ile ya da uygulamaya erişiminiz yoksa /hesap-silme sayfasından silebilirsiniz.',
    ],
  },
  {
    id: 'cocuklar',
    heading: '15. Çocukların Gizliliği',
    paragraphs: [
      'Snoresis 18 yaşından küçükler için tasarlanmamıştır ve bilerek 18 yaş altı kişilerden veri toplamaz.',
    ],
  },
  {
    id: 'degisiklikler',
    heading: '16. Değişiklikler ve İletişim',
    paragraphs: [
      `Bu politika güncellendiğinde yeni sürüm bu sayfada yayımlanır ve önemli değişiklikler uygulama içinde bildirilir; uygulama sizden güncel metni yeniden onaylamanızı ister. Sorularınız için: ${PROJECT.email}.`,
      MEDICAL_DISCLAIMER,
    ],
  },
];
