// İletişim ve proje bilgileri tek yerde. Snoresis bir şirket değil, bir araştırma projesidir:
// satış, fatura veya ticari unvan bilgisi burada yer almaz.
export const SITE = {
  email: 'snoresis.app@gmail.com',
  address: 'İzmir Bakırçay Üniversitesi, Bilgisayar Mühendisliği Bölümü, İzmir',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('İzmir Bakırçay Üniversitesi'),
};

/** Projeyi ve veri sorumlusunu tanıtan bilgiler (mobil uygulamadaki AppConstants ile aynı). */
export const PROJECT = {
  /** Kısa kurum satırı: alt bilgi ve yasal metinlerde kullanılır. */
  affiliation: 'İzmir Bakırçay Üniversitesi Bilgisayar Mühendisliği — TÜBİTAK 2209-A Araştırma Projesi',
  /** KVKK veri sorumlusu: araştırma projesinin yürütücüsü (gerçek kişi). */
  dataControllerName: 'İrem Gök',
  dataControllerAffiliation:
    'İzmir Bakırçay Üniversitesi, Bilgisayar Mühendisliği Bölümü — TÜBİTAK 2209-A araştırma projesi',
  email: SITE.email,
  /**
   * Etik kurul durumu. Onay alındığında karar tarihi ve sayısıyla güncelleyin
   * (ör. "… Etik Kurulu'nun 12.01.2027 tarih ve 2027/01 sayılı kararıyla onaylanmıştır.").
   */
  ethicsStatus:
    'Etik kurul değerlendirme süreci devam etmektedir. Etik kurul onayı alınmadan katılımcılarla ölçüm yapılmaz; onay alındığında karar tarihi ve sayısı bu sayfada yayımlanacaktır.',
};

export const NAV_LINKS = [
  { id: 'hakkimizda', label: 'Hakkımızda' },
  { id: 'cihaz', label: 'Cihaz' },
  { id: 'ozellikler', label: 'Özellikler' },
  { id: 'uygulama', label: 'Uygulama' },
  { id: 'pilot', label: 'Pilot Çalışma' },
  { id: 'sss', label: 'SSS' },
  { id: 'iletisim', label: 'Bize Ulaşın' },
] as const;
