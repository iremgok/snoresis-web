import type { Policy, PolicyKey } from '../types';
import { PROJECT } from './site';

// Snoresis bir araştırma projesidir: satış, sipariş veya ödeme metni yoktur.
// Uygulamanın aydınlatma metni ve gizlilik politikası /gizlilik sayfasındadır (data/privacy.ts).

export const MEDICAL_DISCLAIMER =
  'Snoresis bir araştırma prototipidir; web sitesi, cihaz ve uygulama tıbbi teşhis amacı taşımaz. Sağlanan veriler bilgilendirme amaçlıdır.';

const UPDATED = '2026-12-09';

const controllerLines = [
  `Veri sorumlusu: ${PROJECT.dataControllerName} (${PROJECT.dataControllerAffiliation})`,
  `E-posta: ${PROJECT.email}`,
];

export const POLICIES: Record<PolicyKey, Policy> = {
  kvkk: {
    title: 'KVKK Aydınlatma Metni (Web Sitesi Formları)',
    updated: UPDATED,
    blocks: [
      {
        paragraphs: [
          '6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m.10 uyarınca, bu web sitesindeki iletişim, “Haberdar Ol” ve pilot çalışma başvuru formlarıyla paylaştığınız kişisel verilerin nasıl işlendiğini açıklarız. Mobil uygulamanın aydınlatma metni Gizlilik Politikası sayfasında (/gizlilik) yer alır.',
        ],
      },
      { heading: '1. Veri Sorumlusu', list: controllerLines },
      {
        heading: '2. İşlenen Veriler',
        list: [
          'İletişim formu: ad soyad, e-posta adresi ve mesajınız.',
          '“Haberdar Ol”: yalnızca e-posta adresiniz.',
          'Pilot başvurusu: ad soyad, e-posta adresi, 18 yaşını doldurduğunuza ve Android telefonunuz olduğuna dair beyanınız ve isteğe bağlı notunuz.',
        ],
        paragraphs: [
          'Formlarda sağlık verisi istenmez; lütfen mesajlarınıza sağlık bilgisi yazmayın. Pilot çalışmadaki ölçümler ayrıca imzalanan gönüllü onam formuna tabidir.',
        ],
      },
      {
        heading: '3. Amaç ve Hukuki Sebep',
        paragraphs: [
          'Veriler yalnızca sorunuza yanıt vermek, projedeki gelişmeleri size e-postayla bildirmek ve pilot çalışma başvurunuzu değerlendirip sizinle iletişime geçmek amacıyla, KVKK m.5/2 (c) bir sözleşmenin kurulmasıyla doğrudan ilgili olması ve (f) meşru menfaat hukuki sebeplerine dayanılarak işlenir. Reklam veya pazarlama amacıyla kullanılmaz, satılmaz.',
        ],
      },
      {
        heading: '4. Aktarım',
        paragraphs: [
          'Mesajlar e-posta yoluyla iletildiği için e-posta hizmet sağlayıcısının (Google, Gmail) sunucularında, yurt dışında saklanabilir; bu aktarım KVKK m.9 kapsamında formu göndermenizle verdiğiniz açık rızaya dayanır. Veriler başka hiçbir üçüncü kişiyle paylaşılmaz.',
        ],
      },
      {
        heading: '5. Saklama Süresi',
        paragraphs: [
          'Form verileri araştırma projesi süresince saklanır ve proje sona erdiğinde ya da silinmesini istediğinizde silinir. “Haberdar Ol” listesinden dilediğiniz an çıkabilirsiniz.',
        ],
      },
      {
        heading: '6. Haklarınız',
        paragraphs: [
          `KVKK m.11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı üçüncü kişileri bilme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı ${PROJECT.email} adresine iletebilirsiniz; talebiniz en geç 30 gün içinde ücretsiz sonuçlandırılır.`,
        ],
      },
      { heading: '7. Tıbbi Uyarı', paragraphs: [MEDICAL_DISCLAIMER] },
    ],
  },

  terms: {
    title: 'Kullanım Koşulları',
    updated: UPDATED,
    blocks: [
      {
        heading: '1. Kapsam',
        paragraphs: [
          `Bu koşullar Snoresis web sitesinin ve Snoresis mobil uygulamasının kullanımına ilişkindir. Snoresis, ${PROJECT.affiliation} kapsamında yürütülen bir araştırma projesidir; ticari bir ürün veya şirket değildir.`,
        ],
      },
      {
        heading: '2. Hizmetin Niteliği',
        paragraphs: [
          'Snoresis cihazı ve uygulaması bir araştırma prototipidir ve tescilli bir tıbbi cihaz değildir. Uygulama tanı koymaz, tedavi önermez ve uyku testinin (polisomnografi) yerine geçmez; ürettiği skorlar yalnızca ön tarama ve kişisel takip amaçlıdır. Uygulama acil yardım aracı değildir: acil bir durumda 112’yi arayın.',
          MEDICAL_DISCLAIMER,
        ],
      },
      {
        heading: '3. Satış Yapılmaz',
        paragraphs: [
          'Bu site üzerinden cihaz satışı, sipariş veya ödeme alınmaz. Cihaz yalnızca kapalı pilot çalışmaya katılan gönüllülere, gönüllü onam formu kapsamında geçici olarak verilir.',
        ],
      },
      {
        heading: '4. Kullanıcının Yükümlülükleri',
        list: [
          'Formlarda doğru bilgi vermek,',
          'Siteyi ve uygulamayı hukuka aykırı amaçlarla, otomatik yazılımlarla veya sisteme zarar verecek şekilde kullanmamak.',
        ],
      },
      {
        heading: '5. Fikri Mülkiyet',
        paragraphs: [
          'Site ve uygulamadaki yazılım, tasarım, logo, metin ve görseller proje ekibine aittir; izinsiz kopyalanamaz veya ticari amaçla kullanılamaz.',
        ],
      },
      {
        heading: '6. Sorumluluk',
        paragraphs: [
          'Raporlara dayanılarak hekime danışılmadan alınan sağlık kararlarından proje ekibi sorumlu tutulamaz. Prototip niteliği nedeniyle hizmette kesinti veya hata olabilir.',
        ],
      },
      {
        heading: '7. Değişiklikler',
        paragraphs: [
          'Bu koşullar güncellenebilir; güncel metin bu sayfada yayımlandığı tarihte yürürlüğe girer. Uyuşmazlıklarda Türkiye Cumhuriyeti hukuku uygulanır.',
        ],
      },
    ],
  },

  cookies: {
    title: 'Çerez Politikası',
    updated: UPDATED,
    blocks: [
      {
        paragraphs: [
          'Bu site analitik, reklam, pazarlama veya üçüncü taraf takip çerezi kullanmaz.',
          'Tarayıcınızın yerel depolamasında yalnızca çerez bilgilendirmesini gördüğünüz bilgisi saklanır; bu, bildirimin her ziyarette yeniden çıkmaması için gereklidir ve kişisel veri içermez.',
        ],
      },
      {
        heading: 'Yazı Tipleri',
        paragraphs: [
          'Sayfadaki yazı tipleri Google Fonts üzerinden yüklenir. Bu sırada tarayıcınız Google sunucularına bağlanır ve IP adresiniz Google’a iletilir; bu bağlantı çerez bırakmaz.',
        ],
      },
      {
        heading: 'Yönetme',
        paragraphs: [
          'Tarayıcı ayarlarınızdan yerel depolamayı dilediğiniz zaman silebilirsiniz; bu durumda bilgilendirme bir sonraki ziyaretinizde yeniden gösterilir.',
        ],
      },
    ],
  },
};
