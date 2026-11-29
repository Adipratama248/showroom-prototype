export interface MotorSpec {
  engineType: string;
  displacement: string;
  power: string;
  torque: string;
  transmission: string;
  fuelSystem: string;
  fuelCapacity: string;
  features: string[];
  colors: { name: string; hex: string }[];
}

export interface Motorcycle {
  id: string;
  name: string;
  tagline: string;
  category: 'Matic Premium' | 'Matic Fashion' | 'Sport Bike' | 'Bebek/Cub' | 'Electric (EV)';
  price: number;
  priceFormatted: string;
  dpMin: number;
  dpFormatted: string;
  installmentFormatted: string;
  badge?: 'Best Seller' | 'New Arrival' | 'Promo Spesial' | 'Hot Deal';
  image: string;
  description: string;
  spec: MotorSpec;
}

export const MOTORCYCLES: Motorcycle[] = [
  {
    id: 'pcx-160',
    name: 'New Honda PCX 160 ABS',
    tagline: 'The Majestic Cruiser Matic Premium',
    category: 'Matic Premium',
    price: 36850000,
    priceFormatted: 'Rp 36.850.000',
    dpMin: 2500000,
    dpFormatted: 'Rp 2.500.000',
    installmentFormatted: 'Rp 1.480.000 /bln',
    badge: 'Best Seller',
    image: '/images/motors/pcx-160.jpg',
    description: 'Skutik premium dengan mesin 160cc 4-katup eSP+, Honda Selectable Torque Control (HSTC), dan desain bodi mewah berkasta tinggi untuk kenyamanan maksimal berkendara harian dan turing.',
    spec: {
      engineType: '4-Langkah, 4-Valve, eSP+',
      displacement: '156.9 cc',
      power: '11.8 kW (16 PS) / 8.500 rpm',
      torque: '14.7 Nm / 6.500 rpm',
      transmission: 'Otomatis, V-Matic',
      fuelSystem: 'PGM-FI (Programmed Fuel Injection)',
      fuelCapacity: '8.1 Liter',
      features: [
        'Honda Smart Key System with Alarm',
        'HSTC (Honda Selectable Torque Control)',
        'Anti-Lock Braking System (ABS) depan',
        'Bagasi Ekstra Luas 30 Liter',
        'USB Charger type A di console box',
        'Full Digital Panel Meter informatif'
      ],
      colors: [
        { name: 'Imperial Matte Blue', hex: '#1e3a5f' },
        { name: 'Wonderful White', hex: '#f8fafc' },
        { name: 'Majestic Matte Red', hex: '#991b1b' },
        { name: 'Glorious Matte Black', hex: '#18181b' }
      ]
    }
  },
  {
    id: 'adv-160',
    name: 'Honda ADV 160',
    tagline: 'Explore New Heights with Adventure Soul',
    category: 'Matic Premium',
    price: 39500000,
    priceFormatted: 'Rp 39.500.000',
    dpMin: 3000000,
    dpFormatted: 'Rp 3.000.000',
    installmentFormatted: 'Rp 1.590.000 /bln',
    badge: 'New Arrival',
    image: '/images/motors/adv-160.jpg',
    description: 'Skutik penjelajah jalanan tangguh dengan ground clearance tinggi, windshield adjustable 2 posisi, dan suspensi subtank belakang siap melibas segala rute petualangan.',
    spec: {
      engineType: '4-Langkah, 4-Katup, eSP+ Berpendingin Cairan',
      displacement: '156.9 cc',
      power: '11.8 kW (16 PS) / 8.500 rpm',
      torque: '14.7 Nm / 6.500 rpm',
      transmission: 'Otomatis, V-Matic',
      fuelSystem: 'PGM-FI',
      fuelCapacity: '8.1 Liter',
      features: [
        'Two Step Adjustable Windscreen',
        'Subtank Rear Suspension',
        'Full Digital Meter ala Rally Dakar',
        'Emergency Stop Signal (ESS)',
        'Tapered Handlebar untuk kestabilan ergonomis'
      ],
      colors: [
        { name: 'Dynamic Red', hex: '#b91c1c' },
        { name: 'Tough Matte Brown', hex: '#451a03' },
        { name: 'Tough Matte Black', hex: '#171717' }
      ]
    }
  },
  {
    id: 'vario-160',
    name: 'All New Honda Vario 160',
    tagline: 'Brand New Perfection and Sporty Power',
    category: 'Matic Premium',
    price: 27900000,
    priceFormatted: 'Rp 27.900.000',
    dpMin: 1500000,
    dpFormatted: 'Rp 1.500.000',
    installmentFormatted: 'Rp 1.120.000 /bln',
    badge: 'Promo Spesial',
    image: '/images/motors/vario-160.jpg',
    description: 'Desain bodi sporty berotot dengan rangka eSAF yang lincah dan mesin bertenaga tinggi, ideal untuk mobilitas gesit di perkotaan.',
    spec: {
      engineType: '4 Langkah, 4-Katup, eSP+',
      displacement: '156.9 cc',
      power: '11.3 kW (15.4 PS) / 8.500 rpm',
      torque: '13.8 Nm / 7.000 rpm',
      transmission: 'Otomatis, Sentrifugal tipe Kering',
      fuelSystem: 'PGM-FI',
      fuelCapacity: '5.5 Liter',
      features: [
        'Honda Smart Key System',
        'All LED Lighting System',
        'Full Digital Panelmeter',
        'USB Charger in Console Box',
        'Ban Tubeless Lebar (Depan 100/80, Belakang 120/70)'
      ],
      colors: [
        { name: 'Grande Matte Red', hex: '#7f1d1d' },
        { name: 'Grande Matte Black', hex: '#09090b' },
        { name: 'Active Matte Blue', hex: '#1e40af' }
      ]
    }
  },
  {
    id: 'scoopy-prestige',
    name: 'New Honda Scoopy Prestige',
    tagline: 'Move with Unique Retro-Modern Style',
    category: 'Matic Fashion',
    price: 23150000,
    priceFormatted: 'Rp 23.150.000',
    dpMin: 900000,
    dpFormatted: 'Rp 900.000',
    installmentFormatted: 'Rp 890.000 /bln',
    badge: 'Best Seller',
    image: '/images/motors/scoopy-prestige.jpg',
    description: 'Ikon skutik fashion retro modern dengan velg 12 inci tapak lebar, lampu depan LED proyektor unik, dan smart key system yang fashionable.',
    spec: {
      engineType: '4-Langkah, SOHC dengan eSP',
      displacement: '109.5 cc',
      power: '6.6 kW (9 PS) / 7.500 rpm',
      torque: '9.3 Nm / 5.500 rpm',
      transmission: 'Otomatis, V-Matic',
      fuelSystem: 'PGM-FI',
      fuelCapacity: '4.2 Liter',
      features: [
        'LED Projector Headlight Iconic',
        'Smart Key System dengan Answer Back',
        'USB Charger praktis',
        'Functional Hook gantung barang',
        'Konsumsi BBM super irit hingga 59 km/liter'
      ],
      colors: [
        { name: 'Prestige White', hex: '#f1f5f9' },
        { name: 'Prestige Black', hex: '#18181b' },
        { name: 'Stylish Green', hex: '#14532d' },
        { name: 'Stylish Red', hex: '#991b1b' }
      ]
    }
  },
  {
    id: 'cbr-250rr',
    name: 'Honda CBR250RR SP Quick Shifter',
    tagline: 'Total Control Racing DNA Super Sport',
    category: 'Sport Bike',
    price: 79800000,
    priceFormatted: 'Rp 79.800.000',
    dpMin: 7500000,
    dpFormatted: 'Rp 7.500.000',
    installmentFormatted: 'Rp 2.950.000 /bln',
    badge: 'Hot Deal',
    image: '/images/motors/cbr-250rr.jpg',
    description: 'Mahakarya sport bike 250cc 2 silinder terkencang di kelasnya, dilengkapi Quick Shifter 4 mode, Assist & Slipper Clutch, dan Throttle By Wire.',
    spec: {
      engineType: '4-Stroke, 8-Valve, Parallel Twin Cylinder',
      displacement: '249.7 cc',
      power: '31 kW (42 PS) / 13.000 rpm',
      torque: '25 Nm / 11.000 rpm',
      transmission: 'Manual 6-Speed dengan Quick Shifter',
      fuelSystem: 'PGM-FI dengan Throttle By Wire System',
      fuelCapacity: '14.5 Liter',
      features: [
        'Quick Shifter 4 Setting Mode',
        'Assist / Slipper Clutch anti-selip',
        'Inverted Front Suspension (Upside Down)',
        '3-Step Riding Mode (Comfort, Sport, Sport+)',
        'Dual Exhaust System bertenaga gahar'
      ],
      colors: [
        { name: 'Tricolor Racing Red', hex: '#b91c1c' },
        { name: 'Mystic Matte Black', hex: '#0f172a' },
        { name: 'Bravery Red Black', hex: '#7f1d1d' }
      ]
    }
  },
  {
    id: 'crf-150l',
    name: 'Honda CRF 150L Dual Purpose',
    tagline: 'Unleash Your True Off-Road Adventure Spirit',
    category: 'Sport Bike',
    price: 36500000,
    priceFormatted: 'Rp 36.500.000',
    dpMin: 2800000,
    dpFormatted: 'Rp 2.800.000',
    installmentFormatted: 'Rp 1.450.000 /bln',
    badge: 'Promo Spesial',
    image: '/images/motors/crf-150l.jpg',
    description: 'Motor trail dual-purpose siap menerabas jalanan aspal maupun trek berbatu dengan suspensi Showa Long Travel Gold Anodized.',
    spec: {
      engineType: '4-Langkah, SOHC, Satu Silinder',
      displacement: '149.15 cc',
      power: '9.51 kW (12.91 PS) / 8.000 rpm',
      torque: '12.43 Nm / 6.500 rpm',
      transmission: '5-Speed Manual',
      fuelSystem: 'PGM-FI',
      fuelCapacity: '7.2 Liter',
      features: [
        'Inverted Front Suspension Showa 37mm',
        'Wavy Disc Brake Depan & Belakang',
        'Velg Alumunium Ring 21 (depan) & 18 (belakang)',
        'Digital Speedometer Compact & Tangguh',
        'Alumunium Rims kuat & ringan'
      ],
      colors: [
        { name: 'Extreme Red', hex: '#dc2626' },
        { name: 'Extreme Black', hex: '#18181b' },
        { name: 'Extreme White Gray', hex: '#94a3b8' }
      ]
    }
  },
  {
    id: 'supra-gtr-150',
    name: 'Honda Supra GTR 150 Exclusive',
    tagline: 'Discover Great Feelings of High Performance Cub',
    category: 'Bebek/Cub',
    price: 25400000,
    priceFormatted: 'Rp 25.400.000',
    dpMin: 1200000,
    dpFormatted: 'Rp 1.200.000',
    installmentFormatted: 'Rp 980.000 /bln',
    badge: 'Hot Deal',
    image: '/images/motors/supra-gtr-150.jpg',
    description: 'Motor bebek sport penjelajah bermesin DOHC 6-speed yang bertenaga agresif namun sangat tangguh untuk perjalanan jarak jauh.',
    spec: {
      engineType: '4-Langkah, DOHC, 4 Katup',
      displacement: '149.16 cc',
      power: '12.0 kW (16.3 PS) / 9.000 rpm',
      torque: '14.2 Nm / 6.500 rpm',
      transmission: 'Manual, 6 Kecepatan',
      fuelSystem: 'PGM-FI',
      fuelCapacity: '4.5 Liter',
      features: [
        'Mesin DOHC 150cc Generasi Juara',
        'Digital Meter Panel Informatif',
        'Rem Cakram Depan & Belakang',
        'Ban Tubeless Lebar Kestabilan Tinggi',
        'Lampu Depan Dual Layer LED'
      ],
      colors: [
        { name: 'Exclusive Matte Red', hex: '#991b1b' },
        { name: 'Exclusive Matte Silver', hex: '#64748b' }
      ]
    }
  },
  {
    id: 'em1-e',
    name: 'Honda EM1 e: & Plus (Electric)',
    tagline: 'Green Future Mobility with Honda Mobile Power Pack',
    category: 'Electric (EV)',
    price: 33000000,
    priceFormatted: 'Rp 33.000.000',
    dpMin: 1000000,
    dpFormatted: 'Rp 1.000.000',
    installmentFormatted: 'Rp 1.150.000 /bln',
    badge: 'New Arrival',
    image: '/images/motors/em1-e.jpg',
    description: 'Motor listrik modern ramah lingkungan dengan kemudahan Honda Mobile Power Pack e: (swappable battery), tenang, halus, dan nol emisi.',
    spec: {
      engineType: 'In-wheel In-hub Brushless Motor Listrik',
      displacement: 'Elektrik / 1.7 kW Max',
      power: '1.7 kW / 540 rpm',
      torque: '90 Nm',
      transmission: 'Direct Drive Otomatis',
      fuelSystem: 'Honda Mobile Power Pack e: (Lithium-ion 50.26V)',
      fuelCapacity: 'Jarak Tempuh ~41.1 km per baterai penuh',
      features: [
        'Baterai Dapat Dilepas & Dicas di Rumah / Tukar Swapping',
        'Garansi Baterai Resmi Honda',
        'Digital Speedometer Modern',
        'Mode Berkendara STD & ECON',
        'Subdisi Pemerintah Tersedia'
      ],
      colors: [
        { name: 'Innovative White', hex: '#f8fafc' },
        { name: 'Smart Red', hex: '#ef4444' },
        { name: 'Matte Ballistic Black', hex: '#171717' }
      ]
    }
  }
];

export const SHOWROOM_INFO = {
  name: 'Bintang Motor Raya Honda Blitar',
  tagline: 'Dealer Resmi Sepeda Motor Honda Terlengkap & Terpercaya di Blitar Raya',
  address: 'Jl. Merdeka No. 88, Kepanjenkidul, Kota Blitar, Jawa Timur 66117',
  operationalHours: 'Senin - Sabtu: 08.00 - 17.00 WIB | Minggu: 09.00 - 15.00 WIB',
  salesName: 'Mas Dimas Pratama (Senior Sales Executive)',
  phone: '0812-3456-7890',
  whatsappUrl: 'https://wa.me/6281234567890?text=Halo%20Mas%20Dimas%20Honda%20Blitar%2C%20saya%20ingin%20tanya%20promo%20dan%20katalog%20motor',
  whatsappNumber: '0812-3456-7890',
  email: 'sales@hondablitar-resmi.id',
  googleMapsUrl: 'https://maps.google.com'
};
