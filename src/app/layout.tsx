import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { fetchPublicMetadata } from "@/lib/supabase/queries";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { salesProfile, promo } = await fetchPublicMetadata();

  const dealerName = salesProfile.dealerName;
  const salesName = salesProfile.salesName;
  const promoTitle = promo.title;

  const title = `Promo Motor Honda Blitar Resmi | ${dealerName}`;
  const description = `${promoTitle} di ${dealerName}. Cek harga OTR resmi Jawa Timur terbaru untuk Honda BeAT, Scoopy, Vario, Stylo 160, dan PCX 160. Melayani pembelian tunai maupun kredit DP ringan untuk wilayah Blitar & sekitarnya bersama ${salesName}.`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      "Dealer Honda Blitar",
      dealerName,
      "Promo Motor Honda Blitar",
      promoTitle,
      "Harga OTR Honda Blitar",
      "Kredit Motor Honda Blitar",
      "Harga Stylo 160 Blitar",
      "Harga BeAT PCX Vario Scoopy Blitar",
      "Sales Honda Blitar",
      salesName,
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: SITE_URL,
      siteName: dealerName,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth dark`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-neutral-100 antialiased selection:bg-red-600 selection:text-white transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
