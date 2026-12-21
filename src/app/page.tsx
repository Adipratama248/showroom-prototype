import React, { Suspense } from 'react';
import { connection } from 'next/server';
import { fetchPublicMetadata, fetchPublicShowroomData } from '@/lib/supabase/queries';
import { SITE_URL } from '@/lib/site';
import { formatWhatsappNumber } from '@/lib/whatsapp';
import { ShowroomProvider } from '@/context/ShowroomContext';
import ShowroomClientHome from '@/components/ShowroomClientHome';

async function DealerJsonLd() {
  const { salesProfile, promo } = await fetchPublicMetadata();
  const cleanPhone = formatWhatsappNumber(salesProfile.whatsappRaw);
  const telephone = cleanPhone ? `+${cleanPhone}` : undefined;
  const trimmedAddress = salesProfile.address?.trim() ?? '';
  const hasAddress = trimmedAddress !== '' && trimmedAddress !== '-';
  const sameAs = [
    salesProfile.instagramUrl,
    salesProfile.facebookUrl,
    salesProfile.tiktokUrl,
    salesProfile.youtubeUrl,
  ]
    .map((url) => url?.trim())
    .filter((url): url is string => Boolean(url && /^https?:\/\//i.test(url)));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['AutoDealer', 'LocalBusiness'],
    name: salesProfile.dealerName,
    description: `${promo.title} di ${salesProfile.dealerName}. Melayani penjualan motor Honda resmi harga OTR Jawa Timur secara tunai maupun kredit untuk wilayah Blitar dan sekitarnya.`,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    ...(telephone ? { telephone } : {}),
    email: salesProfile.email,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(hasAddress ? { streetAddress: trimmedAddress } : {}),
      addressLocality: 'Blitar',
      addressRegion: 'Jawa Timur',
      addressCountry: 'ID',
    },
    areaServed: [
      { '@type': 'City', name: 'Kota Blitar' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Blitar' },
      { '@type': 'AdministrativeArea', name: 'Tulungagung' },
      { '@type': 'AdministrativeArea', name: 'Kediri' },
    ],
    openingHours: salesProfile.operationalHours,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    brand: {
      '@type': 'Brand',
      name: 'Honda',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      ...(telephone ? { telephone } : {}),
      contactType: 'sales',
      name: salesProfile.salesName,
      availableLanguage: ['Indonesian'],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  );
}

async function LiveShowroomContent() {
  await connection();
  const initialData = await fetchPublicShowroomData();

  return (
    <ShowroomProvider initialData={initialData}>
      <ShowroomClientHome />
    </ShowroomProvider>
  );
}

function ShowroomLoadingShell() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-10 h-10 rounded-xl bg-red-600 animate-pulse" />
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
          Memuat katalog resmi Honda...
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <DealerJsonLd />
      <Suspense fallback={<ShowroomLoadingShell />}>
        <LiveShowroomContent />
      </Suspense>
    </>
  );
}
