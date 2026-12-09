/**
 * Sumber data tunggal untuk katalog, pricelist, kalkulator kredit, hero, dan promo.
 *
 * - Harga OTR, DP Bayar, dan Angsuran 36x berasal dari pricelist "PROMO HONDA AKHIR TAHUN"
 *   (poster resmi dari klien). Ubah angka hanya di tabel PRICELIST_ROWS di bawah.
 * - Foto motor: satu file per model di /public/images/motors/ (lihat README di folder tersebut).
 * - Identitas sales, nomor WhatsApp, dan jam operasional ada di SHOWROOM_INFO.
 */

// ---------------------------------------------------------------------------
// Helper format & WhatsApp
// ---------------------------------------------------------------------------

/** Format Rupiah deterministik (sama di server & client, aman dari hydration mismatch). */
export function formatRupiah(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  return 'Rp ' + safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Nomor WhatsApp sales dalam format internasional tanpa tanda + (untuk wa.me). */
export const WHATSAPP_NUMBER = '6282264470003';

/** Bersihkan nomor telepon menjadi format internasional 62... untuk tautan wa.me. */
export function sanitizeWhatsAppNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) return WHATSAPP_NUMBER;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

/** Format tampilan nomor HP Indonesia yang rapi (contoh: +62 822-6447-0003). */
export function formatPhoneDisplay(input: string): string {
  const clean = sanitizeWhatsAppNumber(input);
  if (clean.startsWith('62') && clean.length >= 11) {
    const rest = clean.slice(2);
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`;
  }
  return input;
}

/** Bangun tautan WhatsApp: https://wa.me/<number>?text=... */
export function buildWhatsAppUrl(message?: string, phoneNumber?: string): string {
  const cleanNumber = phoneNumber ? sanitizeWhatsAppNumber(phoneNumber) : WHATSAPP_NUMBER;
  const base = `https://wa.me/${cleanNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// ---------------------------------------------------------------------------
// Tipe
// ---------------------------------------------------------------------------

export type MotorFamilyId = 'stylo-160' | 'beat' | 'pcx-160' | 'vario' | 'scoopy' | string;

type SpecProfileId = 'stylo' | 'beat' | 'pcx' | 'vario-125' | 'vario-evo' | 'scoopy';

export interface MotorSpec {
  engineType: string;
  displacement: string;
  power: string;
  torque: string;
  transmission: string;
  fuelSystem: string;
  fuelCapacity: string;
  features: string[];
  /** Opsional. Isi jika data warna resmi dari klien sudah tersedia. */
  colors?: { name: string; hex: string }[];
}

export interface MotorFamily {
  id: MotorFamilyId;
  /** Nama lengkap, dipakai sebagai kategori/filter. */
  name: string;
  /** Label pendek untuk tab (Hero). */
  shortLabel: string;
  tagline: string;
  heroTag: string;
  description: string;
  highlights: string[];
  /** Path foto di /public. Timpa file-nya untuk mengganti foto. */
  image: string;
}

export interface Motorcycle {
  id: string;
  /** Nama lengkap, contoh: "Honda BeAT CBS". */
  name: string;
  family: MotorFamilyId;
  /** Sama dengan nama model (dipakai untuk filter/kategori). */
  category: string;
  /** Nama varian, contoh: "CBS", "ISS/Street", "EVO Nitro". */
  variant: string;
  tagline: string;
  /** Harga OTR (Rp). */
  price: number;
  priceFormatted: string;
  /** DP Bayar minimal (Rp). */
  dpMin: number;
  dpFormatted: string;
  /** Angsuran per bulan untuk tenor 36x pada DP minimal (Rp). */
  installment36: number;
  installmentFormatted: string;
  badge?: string;
  image: string;
  /** URL mentah di database (bisa kosong jika memakai gambar default seri). */
  rawImageUrl?: string;
  description: string;
  spec: MotorSpec;
  /** Urutan tampil dari database. */
  sortOrder?: number;
  /** Apakah unit aktif dan tampil di website publik. */
  isActive?: boolean;
  /** Apakah unit ikut ditampilkan di showcase Hero halaman utama. */
  showInHero?: boolean;
}

// ---------------------------------------------------------------------------
// Model unggulan (urutan = prioritas tampil di Hero & Katalog)
// ---------------------------------------------------------------------------

export const MOTOR_FAMILIES: MotorFamily[] = [
  {
    id: 'stylo-160',
    name: 'Honda Stylo 160',
    shortLabel: 'STYLO 160',
    tagline: 'Skutik retro-modern bertenaga mesin 160cc',
    heroTag: 'Retro-Modern 160cc',
    description:
      'Skutik bergaya retro-modern dengan mesin 160cc eSP+ berpendingin cairan, tersedia dalam varian CBS, ABS, dan ABS SC.',
    highlights: ['Mesin 160cc eSP+ pendingin cairan', 'Desain retro-modern', 'Bagasi 16,5 liter'],
    image: '/images/motors/stylo-160.jpg',
  },
  {
    id: 'beat',
    name: 'Honda BeAT',
    shortLabel: 'BEAT',
    tagline: 'Skutik 110cc irit, ringan, dan lincah untuk harian',
    heroTag: 'Skutik Irit 110cc',
    description:
      'Skutik 110cc eSP yang irit bahan bakar dan mudah dikendarai, tersedia dalam varian CBS, ISS/Street, dan DX.',
    highlights: ['Mesin 110cc eSP irit BBM', 'Tangki 4,2 liter', 'Varian CBS, ISS/Street, DX'],
    image: '/images/motors/beat.jpg',
  },
  {
    id: 'pcx-160',
    name: 'Honda PCX 160',
    shortLabel: 'PCX 160',
    tagline: 'Big matic premium dengan bagasi luas',
    heroTag: 'Big Matic Premium',
    description:
      'Skutik premium 160cc eSP+ dengan bagasi 30 liter dan Smart Key System, tersedia dalam varian CBS, ABS, dan RS.',
    highlights: ['Mesin 160cc 4-valve eSP+', 'Bagasi 30 liter', 'Honda Smart Key System'],
    image: '/images/motors/pcx-160.jpg',
  },
  {
    id: 'vario',
    name: 'Honda Vario',
    shortLabel: 'VARIO',
    tagline: 'Pilihan Vario 125 dan Vario EVO 160cc',
    heroTag: 'Vario 125 & EVO',
    description:
      'Pilihan skutik sporty: Vario 125 (CBS, ISS, Street) dan Vario EVO 160cc (CBS, Nitro, ABS).',
    highlights: ['Vario 125 mesin 125cc eSP', 'Vario EVO mesin 160cc eSP+', 'Varian CBS, ISS, Street, Nitro, ABS'],
    image: '/images/motors/vario.jpg',
  },
  {
    id: 'scoopy',
    name: 'Honda Scoopy',
    shortLabel: 'SCOOPY',
    tagline: 'Skutik retro-modern yang fashionable',
    heroTag: 'Retro-Modern Fashion',
    description:
      'Skutik fashion 110cc eSP dengan desain retro-modern, tersedia dalam varian Fashion, Stylish, dan Prestige.',
    highlights: ['Mesin 110cc eSP', 'Ban tubeless 12 inci', 'Varian Fashion, Stylish, Prestige'],
    image: '/images/motors/scoopy.jpg',
  },
];

// ---------------------------------------------------------------------------
// Spesifikasi per profil mesin (sumber: spesifikasi publik Astra Honda; cocokkan dengan brosur klien)
// ---------------------------------------------------------------------------

const SPEC_PROFILES: Record<SpecProfileId, MotorSpec> = {
  stylo: {
    engineType: '4-Langkah, 4-Valve, eSP+, Pendingin Cairan',
    displacement: '156,9 cc',
    power: '11,3 kW (15,4 PS) / 8.500 rpm',
    torque: '13,8 Nm / 7.000 rpm',
    transmission: 'Otomatis, V-Matic',
    fuelSystem: 'PGM-FI',
    fuelCapacity: '5 Liter',
    features: ['Desain retro-modern', 'Bagasi 16,5 liter', 'Pilihan varian CBS dan ABS'],
  },
  beat: {
    engineType: '4-Langkah, SOHC, eSP, Pendingin Udara',
    displacement: '109,5 cc',
    power: '6,6 kW (9,0 PS) / 7.500 rpm',
    torque: '9,2 Nm / 6.000 rpm',
    transmission: 'Otomatis, V-Matic',
    fuelSystem: 'PGM-FI',
    fuelCapacity: '4,2 Liter',
    features: [
      'Mesin eSP irit bahan bakar',
      'Combi Brake System (CBS)',
      'Varian ISS dilengkapi Idling Stop System',
      'Pilihan varian CBS, ISS/Street, dan DX',
    ],
  },
  pcx: {
    engineType: '4-Langkah, 4-Valve, eSP+, Pendingin Cairan',
    displacement: '156,9 cc',
    power: '11,8 kW (16 PS) / 8.500 rpm',
    torque: '14,7 Nm / 6.500 rpm',
    transmission: 'Otomatis, V-Matic',
    fuelSystem: 'PGM-FI',
    fuelCapacity: '8,1 Liter',
    features: [
      'Honda Smart Key System',
      'Bagasi 30 liter',
      'Varian ABS dilengkapi ABS dan HSTC',
      'Varian RS dilengkapi Honda RoadSync',
    ],
  },
  'vario-125': {
    engineType: '4-Langkah, SOHC, eSP, Pendingin Cairan',
    displacement: '124,8 cc',
    power: '8,2 kW (11,1 PS) / 8.500 rpm',
    torque: '10,8 Nm / 5.000 rpm',
    transmission: 'Otomatis, V-Matic',
    fuelSystem: 'PGM-FI',
    fuelCapacity: '5,5 Liter',
    features: ['Bagasi 18 liter', 'Pilihan varian CBS, ISS, dan Street'],
  },
  'vario-evo': {
    engineType: '4-Langkah, 4-Valve, eSP+, Pendingin Cairan',
    displacement: '156,9 cc',
    power: '11,3 kW (15,4 PS) / 8.500 rpm',
    torque: '14,0 Nm / 6.500 rpm',
    transmission: 'Otomatis, V-Matic',
    fuelSystem: 'PGM-FI',
    fuelCapacity: '5,5 Liter',
    features: [
      'Honda Smart Key System',
      'Lampu full LED dan panel meter digital',
      'Bagasi 18 liter',
      'Pilihan varian CBS, Nitro, dan ABS',
    ],
  },
  scoopy: {
    engineType: '4-Langkah, SOHC, eSP, Pendingin Udara',
    displacement: '109,5 cc',
    power: '6,6 kW (9,0 PS) / 7.500 rpm',
    torque: '9,2 Nm / 6.000 rpm',
    transmission: 'Otomatis, V-Matic',
    fuelSystem: 'PGM-FI',
    fuelCapacity: '4,2 Liter',
    features: [
      'Desain retro-modern',
      'Ban tubeless 12 inci',
      'Varian Stylish dan Prestige dengan Smart Key System',
      'Combi Brake System (CBS)',
    ],
  },
};

// ---------------------------------------------------------------------------
// PRICELIST: PROMO HONDA AKHIR TAHUN (18 varian)
// Kolom: [model, varian, profil spesifikasi, OTR, DP bayar, angsuran 36x]
// ---------------------------------------------------------------------------

type PricelistRow = [MotorFamilyId, string, SpecProfileId, number, number, number];

const PRICELIST_ROWS: PricelistRow[] = [
  ['beat', 'CBS', 'beat', 21450000, 500000, 906000],
  ['beat', 'ISS/Street', 'beat', 22350000, 500000, 950000],
  ['beat', 'DX', 'beat', 22900000, 500000, 980000],
  ['scoopy', 'Fashion', 'scoopy', 25125000, 600000, 1115000],
  ['scoopy', 'Stylish', 'scoopy', 26025000, 600000, 1167000],
  ['scoopy', 'Prestige', 'scoopy', 26025000, 600000, 1167000],
  ['vario', '125 CBS', 'vario-125', 26325000, 700000, 1160000],
  ['vario', '125 ISS', 'vario-125', 28300000, 900000, 1254000],
  ['vario', '125 Street', 'vario-125', 28725000, 900000, 1284000],
  ['vario', 'EVO CBS', 'vario-evo', 29900000, 1000000, 1384000],
  ['vario', 'EVO Nitro', 'vario-evo', 30200000, 1000000, 1408000],
  ['vario', 'EVO ABS', 'vario-evo', 32900000, 1200000, 1508000],
  ['stylo-160', 'CBS', 'stylo', 31625000, 1000000, 1413000],
  ['stylo-160', 'ABS', 'stylo', 34625000, 1500000, 1601000],
  ['stylo-160', 'ABS SC', 'stylo', 36325000, 1800000, 1749000],
  ['pcx-160', 'CBS', 'pcx', 36250000, 1000000, 1594000],
  ['pcx-160', 'ABS', 'pcx', 40225000, 1500000, 1767000],
  ['pcx-160', 'RS', 'pcx', 43025000, 2000000, 1924000],
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const FAMILY_BY_ID = Object.fromEntries(MOTOR_FAMILIES.map((f) => [f.id, f])) as Record<
  MotorFamilyId,
  MotorFamily
>;

export const DEFAULT_SPEC_PROFILE: MotorSpec = SPEC_PROFILES.beat;

export function resolveSpecProfile(series: string, variant = ''): MotorSpec {
  const s = series.toLowerCase();
  const v = variant.toLowerCase();
  if (s.includes('stylo')) return SPEC_PROFILES.stylo;
  if (s.includes('pcx')) return SPEC_PROFILES.pcx;
  if (s.includes('scoopy')) return SPEC_PROFILES.scoopy;
  if (s.includes('vario')) {
    return v.includes('evo') || v.includes('160') ? SPEC_PROFILES['vario-evo'] : SPEC_PROFILES['vario-125'];
  }
  return SPEC_PROFILES.beat;
}

const HERO_DEFAULT_IDS = new Set([
  'stylo-160-cbs',
  'beat-cbs',
  'pcx-160-cbs',
  'vario-125-cbs',
  'scoopy-fashion',
]);

/** Seluruh 18 varian, urutan sama dengan poster pricelist. */
export const MOTORCYCLES: Motorcycle[] = PRICELIST_ROWS.map(
  ([familyId, variant, specId, price, dp, installment36]) => {
    const family = FAMILY_BY_ID[familyId];
    // "Honda Stylo 160" + "CBS" -> "Honda Stylo 160 CBS"; "Honda Vario" + "125 CBS" -> "Honda Vario 125 CBS"
    const name = `${family.name} ${variant}`;
    const id = slugify(`${familyId}-${variant}`);
    return {
      id,
      name,
      family: familyId,
      category: family.name,
      variant,
      tagline: family.tagline,
      price,
      priceFormatted: formatRupiah(price),
      dpMin: dp,
      dpFormatted: formatRupiah(dp),
      installment36,
      installmentFormatted: `${formatRupiah(installment36)} /bln`,
      badge: 'Promo Akhir Tahun',
      image: family.image,
      description: family.description,
      spec: SPEC_PROFILES[specId],
      isActive: true,
      showInHero: HERO_DEFAULT_IDS.has(id),
    };
  }
);

// ---------------------------------------------------------------------------
// Helper akses data
// ---------------------------------------------------------------------------

export function getMotorById(id: string): Motorcycle | undefined {
  return MOTORCYCLES.find((m) => m.id === id);
}

export function getVariantsByFamily(familyId: MotorFamilyId): Motorcycle[] {
  return MOTORCYCLES.filter((m) => m.family === familyId);
}

/** Varian termurah dalam satu model (dipakai untuk "Harga Mulai"). */
export function getStartingVariant(familyId: MotorFamilyId): Motorcycle {
  return getVariantsByFamily(familyId).reduce((lowest, m) => (m.price < lowest.price ? m : lowest));
}

export const LOWEST_PRICE_MOTOR: Motorcycle = MOTORCYCLES.reduce((lowest, m) =>
  m.price < lowest.price ? m : lowest
);

// ---------------------------------------------------------------------------
// Identitas showroom, sales, dan kontak (satu sumber untuk semua halaman)
// ---------------------------------------------------------------------------

const SALES_SHORT_NAME = 'Mbak Devi';

export const SHOWROOM_INFO = {
  name: 'Bintang Motor Raya Honda Blitar',
  tagline: 'Dealer Resmi Sepeda Motor Honda Terlengkap & Terpercaya di Blitar Raya',
  address: 'Jl. Merdeka No. 88, Kepanjenkidul, Kota Blitar, Jawa Timur 66117',
  /** Dipakai di topbar, kontak, dan footer agar selalu konsisten. */
  operationalHours: 'Setiap Hari 08.00 - 17.00 WIB',
  salesName: 'Ajeng Devi Oktaviani',
  salesShortName: SALES_SHORT_NAME,
  salesRole: 'Sales Marketing',
  /** Format tampilan. */
  phone: '+62 822-6447-0003',
  phoneHref: 'tel:+6282264470003',
  whatsappNumber: '+62 822-6447-0003',
  whatsappUrl: buildWhatsAppUrl(
    `Halo ${SALES_SHORT_NAME}, saya ingin tanya Promo Honda Akhir Tahun dan pricelist motor Honda.`
  ),
  email: 'sales@hondablitar-resmi.id',
  googleMapsUrl: 'https://maps.google.com',
};

export interface SalesProfile {
  dealerName: string;
  tagline: string;
  address: string;
  operationalHours: string;
  salesName: string;
  salesShortName: string;
  salesRole: string;
  whatsappRaw: string;
  email: string;
  avatarUrl: string;
  brochureUrl: string;
}

export interface PromoConfig {
  title: string;
  subtitle: string;
  points: [string, string, string];
  endDate?: string;
}

export type LeadStatus = 'Baru' | 'Dihubungi' | 'Closing';

export interface LeadItem {
  id: string;
  customerName: string;
  phone: string;
  motorName: string;
  paymentType: 'Kredit' | 'Cash';
  domicile: string;
  notes: string;
  status: LeadStatus;
  createdAt: string;
}

export const DEFAULT_SALES_PROFILE: SalesProfile = {
  dealerName: SHOWROOM_INFO.name,
  tagline: SHOWROOM_INFO.tagline,
  address: SHOWROOM_INFO.address,
  operationalHours: SHOWROOM_INFO.operationalHours,
  salesName: SHOWROOM_INFO.salesName,
  salesShortName: SHOWROOM_INFO.salesShortName,
  salesRole: SHOWROOM_INFO.salesRole,
  whatsappRaw: WHATSAPP_NUMBER,
  email: SHOWROOM_INFO.email,
  avatarUrl: '',
  brochureUrl: '',
};

/** Tiga poin keunggulan Promo Honda Akhir Tahun (dipakai di Hero & Promo). */
export const PROMO_POINTS: string[] = [
  'Tunai pasti dapat diskon maksimal',
  'Angsuran bisa menyesuaikan kemampuan',
  'Tukar tambah segala merk kendaraan bisa',
];

export const DEFAULT_PROMO_CONFIG: PromoConfig = {
  title: 'PROMO HONDA AKHIR TAHUN',
  subtitle:
    'Pilih Honda Stylo 160, BeAT, PCX 160, Vario, atau Scoopy dengan harga OTR resmi. Siap melayani pembelian tunai maupun kredit untuk wilayah Blitar dan sekitarnya.',
  points: [
    'Tunai pasti dapat diskon maksimal',
    'Angsuran bisa menyesuaikan kemampuan',
    'Tukar tambah segala merk kendaraan bisa',
  ],
  endDate: '2026-12-31',
};

export const DEFAULT_LEADS: LeadItem[] = [
  {
    id: 'lead-1',
    customerName: 'Bpk. Agus Santoso',
    phone: '081234567890',
    motorName: 'Honda Stylo 160 ABS',
    paymentType: 'Kredit',
    domicile: 'Kota Blitar',
    notes: 'Tertarik DP 1,5 jt tenor 36x, warna hijau/krem apakah ready unit?',
    status: 'Baru',
    createdAt: 'Hari ini, 14:20',
  },
  {
    id: 'lead-2',
    customerName: 'Ibu Siti Aminah',
    phone: '085748219034',
    motorName: 'Honda Scoopy Prestige',
    paymentType: 'Cash',
    domicile: 'Sananwetan, Blitar',
    notes: 'Tanya diskon tunai akhir tahun dan apakah bisa dikirim ke rumah hari ini?',
    status: 'Dihubungi',
    createdAt: 'Hari ini, 10:05',
  },
  {
    id: 'lead-3',
    customerName: 'Rizky Febrian',
    phone: '082139104452',
    motorName: 'Honda Vario 125 ISS',
    paymentType: 'Kredit',
    domicile: 'Wlingi, Kab. Blitar',
    notes: 'Mau tukar tambah BeAT 2019 ke Vario 125 ISS, mohon info taksirannya.',
    status: 'Closing',
    createdAt: 'Kemarin, 16:45',
  },
];
