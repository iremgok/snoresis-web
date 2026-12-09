import type { FaqItem } from '../types';

export const FAQ: FaqItem[] = [
  {
    id: 'nedir',
    question: 'Snoresis nedir ve ne işe yarar?',
    answer: [
      'Snoresis, İzmir Bakırçay Üniversitesi Bilgisayar Mühendisliği’nde TÜBİTAK 2209-A kapsamında geliştirilen bir araştırma prototipidir. Tek bir cihaz (parmak modülü + bilek ünitesi) ve bir Android uygulamasından oluşur.',
      'Cihaz gece boyunca SpO₂ ve nabzı ölçer; uygulama olası nefes duraksamalarını işaretler ve sabah okunabilir bir uyku raporu sunar.',
    ],
  },
  {
    id: 'kullanim',
    question: 'Cihaz nasıl kullanılır?',
    answer: [
      'Yatmadan önce bilek ünitesini takıp parmak modülünü parmağınıza yerleştirmeniz yeterli. Ayrıca bir düğmeye basmanız gerekmez: cihaz telefonunuza bağlıyken ve parmağınız sensördeyken gece modu kendiliğinden açılır, parmağınızı çıkardığınızda kapanır.',
      'Ölçümler gece boyunca Bluetooth ile telefonunuza aktarılır; sabah raporunuz uygulamada hazır olur.',
    ],
  },
  {
    id: 'dogruluk',
    question: 'Ölçümler ne kadar doğru?',
    answer: [
      'Doğrulama çalışması henüz tamamlanmadı. Pilot çalışmada cihazın ölçümleri referans bir oksimetreyle karşılaştırılıyor; sonuçlar çalışma tamamlandığında paylaşılacak.',
      'Snoresis tescilli bir tıbbi cihaz değildir; tanı koymaz ve uyku testinin (polisomnografi) yerine geçmez. Raporunuzda dikkat çeken bir bulgu varsa bir hekime danışın.',
    ],
  },
  {
    id: 'satin-alma',
    question: 'Cihazı satın alabilir miyim?',
    answer: [
      'Hayır. Snoresis şu an satışta değildir ve fiyatı belirlenmemiştir. Sağlık ölçümü yapan bir cihaz olduğu için tıbbi cihaz mevzuatı kapsamındaki izinler alınmadan satışa sunulmayacaktır.',
      'Gelişmelerden haberdar olmak için e-postanızı bırakabilir ya da pilot çalışmaya katılmak için başvurabilirsiniz.',
    ],
  },
  {
    id: 'pilot',
    question: 'Pilot çalışmaya kimler katılabilir?',
    answer: [
      '18 yaşını doldurmuş ve Android telefonu olan gönüllüler başvurabilir. Katılım ücretsizdir; gönüllü onam formu imzalanmadan ölçüm yapılmaz ve çalışmadan dilediğiniz an ayrılabilirsiniz.',
    ],
  },
  {
    id: 'veri',
    question: 'Verilerim nerede saklanıyor?',
    answer: [
      'Pilot sürümünde tüm ölçümler yalnızca telefonunuzda, şifreli olarak saklanır; hesap, sunucu veya bulut eşitleme yoktur. Ses hiçbir aşamada kaydedilmez. Ayrıntılar Gizlilik Politikası’nda yer alır.',
    ],
  },
];
