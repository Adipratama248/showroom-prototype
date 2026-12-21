'use client';

import React from 'react';
import { 
  Bike, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ArrowUp, 
  ShieldCheck 
} from 'lucide-react';
import { useShowroom } from '@/context/ShowroomContext';

function normalizeSocialUrl(raw?: string | null): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed || trimmed === '-') return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return '';
  return `https://${trimmed}`;
}

export default function Footer() {
  const { salesInfo } = useShowroom();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const normalizedAddress = salesInfo.address?.trim() ?? '';
  const hasAddress = normalizedAddress !== '' && normalizedAddress !== '-';

  const socialLinks = [
    { label: 'Instagram', url: normalizeSocialUrl(salesInfo.instagramUrl) },
    { label: 'Facebook', url: normalizeSocialUrl(salesInfo.facebookUrl) },
    { label: 'TikTok', url: normalizeSocialUrl(salesInfo.tiktokUrl) },
    { label: 'YouTube', url: normalizeSocialUrl(salesInfo.youtubeUrl) },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800/80 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white shadow-lg">
                <Bike className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">
                    {salesInfo.dealerName}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-red-600 text-white rounded-md">
                    HONDA
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  Dealer Resmi Sepeda Motor Honda Blitar Raya
                </p>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Showroom penjualan resmi sepeda motor Honda melayani pembelian Cash dan Kredit untuk seluruh wilayah Kota Blitar, Kabupaten Blitar, Tulungagung, dan Kediri dengan jaminan unit asli dan pelayanan terpercaya.
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Sertifikasi Dealer Resmi 3S (Sales, Service, Sparepart)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#beranda" className="hover:text-red-400 transition-colors">
                  Beranda & Penawaran Utama
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-red-400 transition-colors">
                  Katalog Motor Lengkap
                </a>
              </li>
              <li>
                <a href="#promo" className="hover:text-red-400 transition-colors">
                  Hot Promo & Diskon DP
                </a>
              </li>
              <li>
                <a href="#pricelist" className="hover:text-red-400 transition-colors">
                  Daftar Harga OTR Jawa Timur
                </a>
              </li>
              <li>
                <a href="#simulasi-kredit" className="hover:text-red-400 transition-colors">
                  Kalkulator Simulasi Kredit
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-red-400 transition-colors">
                  Formulir Pemesanan Sales
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Kantor Pusat & Showroom
            </h4>
            <div className="space-y-2 text-xs text-neutral-400">
              {hasAddress && (
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span>{normalizedAddress}</span>
                </p>
              )}
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{salesInfo.operationalHours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                <a
                  href={salesInfo.defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  {salesInfo.phoneDisplay} ({salesInfo.salesName})
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{salesInfo.email}</span>
              </p>
            </div>

            {/* Social Media Links */}
            {socialLinks.length > 0 && (
              <div className="pt-2">
                <span className="text-[11px] font-semibold text-neutral-400 block mb-2">
                  Media Sosial Resmi:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white text-xs border border-neutral-800 transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left">
            <p>
              &copy; 2026 {salesInfo.dealerName}. Seluruh Hak Cipta Dilindungi Undang-Undang.
            </p>
            <span aria-hidden="true" className="text-neutral-600">
              &bull;
            </span>
            <a
              href="https://www.instagram.com/adprtm.ptr?bqrl=eXhrd2Fka2N0aGhp"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-neutral-500/80 hover:text-neutral-300 transition-colors"
            >
              Created by Adi
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[40px] px-3 py-1.5 flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
