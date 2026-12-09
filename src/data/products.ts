import type { ColorOption } from '../types';

// Renk kartelası: prototip siyahtır; diğer renkler olası seçenekleri gösterir.
export const COLORS: ColorOption[] = [
  { name: 'Siyah', hex: '#1C1D21' },
  { name: 'Beyaz', hex: '#F3F2EE' },
  { name: 'Gri', hex: '#9AA0AA' },
  { name: 'Gold', hex: '#C9A25E' },
  { name: 'Pembe', hex: '#E8A7B6' },
  { name: 'Mavi', hex: '#3D7BEA' },
];

/** Tek cihaz: parmak modülü + bilek ünitesi (mobil uygulamadaki tanımla aynı). */
export const DEVICE = {
  name: 'Snoresis Cihazı',
  tagline: 'Parmak modülü + bilek ünitesi',
  description:
    'Parmak modülündeki optik sensör gece boyunca kandaki oksijeni (SpO₂) ve nabzı ölçer; bilek ünitesi ölçümleri cihaz içinde işleyip Bluetooth ile telefonunuza iletir. Uygulama bu verilerle olası nefes duraksamalarını işaretler.',
  parts: [
    { title: 'Parmak modülü', text: 'Optik (PPG) sensörle SpO₂ ve nabız ölçümü' },
    { title: 'Bilek ünitesi', text: 'Sinyal işleme, pil, uyarı ve Bluetooth LE' },
  ],
  highlights: ['SpO₂ ve nabız', 'Olası nefes duraksamalarını işaretler', 'Bluetooth LE', 'Ham sinyal telefona gönderilmez'],
};
