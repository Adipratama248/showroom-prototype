import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Sales | Bintang Motor Honda Blitar',
  description: 'Dashboard pengelolaan unit motor, harga OTR, promo, profil sales, dan leads showroom Honda Blitar.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
