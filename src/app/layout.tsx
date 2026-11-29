import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bintang Motor Honda Blitar | Dealer Resmi Motor Honda Terlengkap",
  description: "Website resmi Dealer Honda Bintang Motor Blitar. Informasi harga OTR terbaru, katalog motor matic premium, sport, bebek, simulasi kredit murah, dan promo diskon spesial.",
  keywords: [
    "Dealer Honda Blitar",
    "Bintang Motor Blitar",
    "Kredit Motor Honda Blitar",
    "Harga PCX 160 Blitar",
    "Promo Honda Blitar",
    "Sales Honda Blitar"
  ]
};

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
