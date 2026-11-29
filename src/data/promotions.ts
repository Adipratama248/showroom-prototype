export interface Promotion {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  discountNote: string;
  dpStarting: string;
  benefits: string[];
  bannerBg: string;
  accentColor: string;
  applicableModels: string;
}

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-dp-ringan',
    title: 'Grebek Promo DP Ringan Super Murah',
    tagline: 'Miliki Motor Impian Mulai DP 500 Ribuan Saja!',
    badge: 'Paling Diminati',
    discountNote: 'Potongan Angsuran Hingga 3 Bulan',
    dpStarting: 'Mulai Rp 500.000',
    benefits: [
      'Cukup KTP & KK, Proses 1 Hari Langsung Cair',
      'Gratis Jaket Eksklusif + Helm SNI Dealer',
      'Gratis Oli Mesin & Biaya Jasa Servis 1 Tahun',
      'Garansi Rangka eSAF Resmi 5 Tahun Tanpa Batas Jarak Tempuh'
    ],
    bannerBg: 'from-red-900 via-neutral-900 to-black',
    accentColor: 'border-red-600',
    applicableModels: 'Honda BeAT, Scoopy, Genio, Vario 125'
  },
  {
    id: 'promo-maxi-pcx-adv',
    title: 'Special Big Matic Honda Experience',
    tagline: 'Upgrade Gaya Hidup Kelas Sultan dengan Cashback Jutaan',
    badge: 'Cashback s/d Rp 2 Juta',
    discountNote: 'Diskon Spesial OTR Jawa Timur',
    dpStarting: 'Mulai Rp 2.500.000',
    benefits: [
      'Cashback Langsung Tunai / Potongan DP',
      'Bunga Rendah Mulai 0.9% Kerjasama Leasing Terkemuka',
      'Bonus Aksesoris Resmi (Garnish & Cover Remote)',
      'Layanan Antar Unit Sampai Depan Rumah Gratis'
    ],
    bannerBg: 'from-amber-950 via-zinc-900 to-black',
    accentColor: 'border-amber-500',
    applicableModels: 'New PCX 160 & ADV 160'
  },
  {
    id: 'promo-motorsport',
    title: 'Track Ready: Pesta Diskon Motor Sport Honda',
    tagline: 'Sensasi Juara Dunia MotoGP untuk Harian & Touring',
    badge: 'Voucher Modifikasi 1.5 Jt',
    discountNote: 'Bonus Helm Full Face & Sarung Tangan Balap',
    dpStarting: 'Mulai Rp 2.800.000',
    benefits: [
      'Gratis Apparel Eksklusif Honda Racing Corporation',
      'Diskon Pembelian Aksesoris dan Sparepart Asli HGP 15%',
      'Layanan Service Fast Track di Bengkel Resmi AHASS',
      'Bantuan Pengurusan STNK & BPKB Cepat'
    ],
    bannerBg: 'from-blue-950 via-slate-900 to-black',
    accentColor: 'border-blue-500',
    applicableModels: 'CBR250RR, CB150R, CRF 150L, Supra GTR'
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

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Bpk. Hendra Gunawan',
    city: 'Kepanjenkidul, Blitar',
    motorcycle: 'Honda PCX 160 ABS',
    comment: 'Pelayanan Mas Dimas sangat cepat dan transparan! Pengajuan kredit pagi hari, sore motor sudah dikirim ke rumah lengkap dengan STNK sementara dan helm bagus. Sangat recommended untuk warga Blitar!',
    rating: 5,
    date: '3 hari yang lalu',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '2',
    name: 'Ibu Ratna Dewi',
    city: 'Sananwetan, Blitar',
    motorcycle: 'Honda Scoopy Prestige',
    comment: 'Beli Scoopy Prestige dapat potongan DP lumayan besar dan hadiah jaket keren. Gak perlu repot ke dealer, semua proses dibantu lewat WhatsApp. Sukses terus Bintang Motor Blitar!',
    rating: 5,
    date: '1 minggu yang lalu',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '3',
    name: 'Aditya Pratama',
    city: 'Wlingi, Blitar',
    motorcycle: 'Honda CRF 150L',
    comment: 'Unit CRF 150L ready stock tanpa inden lama! Penjelasan spesifikasi sangat detail dan ramah. Pengiriman aman pakai mobil pick up tertutup dealer. Mantap!',
    rating: 5,
    date: '2 minggu yang lalu',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  }
];
