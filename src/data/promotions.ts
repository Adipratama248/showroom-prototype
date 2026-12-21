import {
  LOWEST_PRICE_MOTOR,
  MOTORCYCLES,
  SHOWROOM_INFO,
  formatRupiah
} from '@/data/motorcycles';

export interface Promotion {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  discountNote: string;
  /** Label & nilai pada kotak sorotan di kartu promo. */
  highlightLabel: string;
  highlightValue: string;
  benefits: string[];
  bannerBg: string;
  accentColor: string;
  applicableModels: string;
}

// Angka promo selalu diturunkan dari pricelist agar tidak pernah berbeda dengan data resmi.
const LOWEST_DP = Math.min(...MOTORCYCLES.map((m) => m.dpMin));
const LOWEST_DP_MOTOR = MOTORCYCLES.find((m) => m.dpMin === LOWEST_DP) ?? LOWEST_PRICE_MOTOR;
const LOWEST_INSTALLMENT = Math.min(...MOTORCYCLES.map((m) => m.installment36));
const SALES = SHOWROOM_INFO.salesShortName;

export const PROMO_TITLE = 'PROMO HONDA AKHIR TAHUN';

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-tunai',
    title: 'Tunai Pasti Dapat Diskon Maksimal',
    tagline: 'Beli cash di Honda Blitar, tanyakan diskon terbaik untuk unit pilihan Anda',
    badge: 'Pembelian Tunai',
    discountNote: 'Promo Honda Akhir Tahun',
    highlightLabel: 'Harga OTR Mulai',
    highlightValue: formatRupiah(LOWEST_PRICE_MOTOR.price),
    benefits: [
      'Diskon maksimal khusus pembelian tunai',
      `Harga OTR mulai ${formatRupiah(LOWEST_PRICE_MOTOR.price)} (${LOWEST_PRICE_MOTOR.name})`,
      '18 varian: BeAT, Scoopy, Vario, Stylo 160, dan PCX 160',
      `Konsultasi dan nego langsung dengan ${SALES}`
    ],
    bannerBg: 'from-red-900 via-neutral-900 to-black',
    accentColor: 'border-red-600',
    applicableModels: 'BeAT, Scoopy, Vario, Stylo 160, PCX 160'
  },
  {
    id: 'promo-angsuran',
    title: 'Angsuran Menyesuaikan Kemampuan',
    tagline: 'Pilih DP dan tenor yang pas untuk Anda, angsuran 36x mulai ringan',
    badge: 'Kredit Angsuran 36x',
    discountNote: `DP mulai ${formatRupiah(LOWEST_DP)}`,
    highlightLabel: 'DP Bayar Mulai',
    highlightValue: formatRupiah(LOWEST_DP),
    benefits: [
      `DP bayar mulai ${formatRupiah(LOWEST_DP)} (${LOWEST_DP_MOTOR.name})`,
      `Angsuran 36x mulai ${formatRupiah(LOWEST_INSTALLMENT)} per bulan`,
      'Besar DP dan tenor bisa disesuaikan dengan kemampuan',
      'Hitung sendiri di kalkulator simulasi kredit'
    ],
    bannerBg: 'from-amber-950 via-zinc-900 to-black',
    accentColor: 'border-amber-500',
    applicableModels: 'BeAT, Scoopy, Vario, Stylo 160, PCX 160'
  },
  {
    id: 'promo-tukar-tambah',
    title: 'Tukar Tambah Segala Merk',
    tagline: 'Punya kendaraan lama? Tukar dengan Honda baru pilihan Anda',
    badge: 'Tukar Tambah',
    discountNote: 'Semua merk kendaraan',
    highlightLabel: 'Tukar Tambah',
    highlightValue: 'Segala Merk',
    benefits: [
      'Kendaraan lama dari segala merk bisa ditukar tambah',
      `Hubungi ${SALES} untuk informasi taksiran kendaraan lama`,
      'Konsultasi langsung via WhatsApp'
    ],
    bannerBg: 'from-blue-950 via-slate-900 to-black',
    accentColor: 'border-blue-500',
    applicableModels: 'BeAT, Scoopy, Vario, Stylo 160, PCX 160'
  }
];

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  motorcycle: string;
  comment: string;
  rating: number;
  date: string;
  image: string;
}

// CATATAN: testimoni di bawah masih contoh. Ganti dengan testimoni asli pelanggan klien.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Bpk. Hendra Gunawan',
    city: 'Kepanjenkidul, Blitar',
    motorcycle: 'Honda PCX 160',
    comment: `Pelayanan ${SALES} sangat cepat dan transparan! Pengajuan kredit pagi hari, sore motor sudah dikirim ke rumah. Sangat recommended untuk warga Blitar!`,
    rating: 5,
    date: '3 hari yang lalu',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '2',
    name: 'Ibu Ratna Dewi',
    city: 'Sananwetan, Blitar',
    motorcycle: 'Honda Scoopy Prestige',
    comment: `Beli Scoopy Prestige dibantu ${SALES} dari awal sampai selesai, angsurannya pas dengan kemampuan. Gak perlu repot ke dealer, semua proses lewat WhatsApp. Sukses terus Oca Motor Honda Blitar!`,
    rating: 5,
    date: '1 minggu yang lalu',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '3',
    name: 'Aditya Pratama',
    city: 'Wlingi, Blitar',
    motorcycle: 'Honda Vario 125',
    comment: 'Penjelasan spesifikasi dan simulasi angsuran Vario 125 sangat detail dan ramah. Pengiriman unit aman sampai rumah. Mantap!',
    rating: 5,
    date: '2 minggu yang lalu',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  }
];
