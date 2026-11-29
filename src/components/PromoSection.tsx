'use client';

import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Tag, 
  Gift, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  MessageCircle,
  ShieldCheck
} from 'lucide-react';
import { PROMOTIONS } from '@/data/promotions';

export default function PromoSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getPromoWhatsAppUrl = (promoTitle: string) => {
    const text = encodeURIComponent(
      `Halo Mas Dimas (Honda Blitar), saya ingin klaim promo diskon:\n` +
      `"${promoTitle}"\n` +
      `Apakah kuotanya masih tersedia hari ini? Mohon infonya ya.`
    );
    return `https://wa.me/6281234567890?text=${text}`;
  };

  return (
    <section id="promo" className="py-14 sm:py-20 bg-slate-100 dark:bg-neutral-950 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Urgent Promo Countdown Banner */}
        <div className="bg-gradient-to-r from-red-950 via-neutral-900 to-red-950 border border-red-700/50 rounded-3xl p-5 sm:p-8 mb-12 sm:mb-16 shadow-2xl relative overflow-hidden text-white">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="text-center lg:text-left space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/30 border border-red-500/50 text-red-300 text-xs font-bold">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>FLASH DEAL PROMO BULAN INI</span>
              </div>
              <h3 className="text-xl sm:text-3xl font-black text-white">
                Diskon Spesial & Bonus Berlimpah Serah Terima Cepat!
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-xl">
                Potongan tenor angsuran hingga 3 bulan + Voucher aksesoris original untuk setiap transaksi bulan ini.
              </p>
            </div>

            {/* Countdown Clock Display */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-3 flex-wrap">
              <div className="flex flex-col items-center bg-neutral-950/80 border border-neutral-700 px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl min-w-[50px] sm:min-w-[64px]">
                <span className="text-lg sm:text-2xl font-black text-white">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="text-[9px] sm:text-[10px] text-neutral-400 uppercase font-semibold">Hari</span>
              </div>
              <span className="text-base sm:text-lg font-bold text-red-500">:</span>
              <div className="flex flex-col items-center bg-neutral-950/80 border border-neutral-700 px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl min-w-[50px] sm:min-w-[64px]">
                <span className="text-lg sm:text-2xl font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[9px] sm:text-[10px] text-neutral-400 uppercase font-semibold">Jam</span>
              </div>
              <span className="text-base sm:text-lg font-bold text-red-500">:</span>
              <div className="flex flex-col items-center bg-neutral-950/80 border border-neutral-700 px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl min-w-[50px] sm:min-w-[64px]">
                <span className="text-lg sm:text-2xl font-black text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[9px] sm:text-[10px] text-neutral-400 uppercase font-semibold">Menit</span>
              </div>
              <span className="text-base sm:text-lg font-bold text-red-500">:</span>
              <div className="flex flex-col items-center bg-neutral-950/80 border border-neutral-700 px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl min-w-[50px] sm:min-w-[64px]">
                <span className="text-lg sm:text-2xl font-black text-red-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[9px] sm:text-[10px] text-neutral-400 uppercase font-semibold">Detik</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-700/60 text-red-600 dark:text-red-400 text-xs font-semibold mb-2 sm:mb-3">
            <Tag className="w-3.5 h-3.5" />
            <span>Paket Penawaran Terbaik</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Program Promo Showroom Honda Blitar
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-base mt-2">
            Pilih paket promo yang sesuai dengan budget Anda. Kami pastikan Anda mendapatkan penawaran paling menguntungkan.
          </p>
        </div>

        {/* Promotion Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className={`bg-gradient-to-b ${promo.bannerBg} border ${promo.accentColor} rounded-3xl p-5 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group text-white`}
            >
              <div>
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-white text-neutral-950 shadow-md">
                    {promo.badge}
                  </span>
                  <span className="text-xs font-semibold text-amber-300">
                    {promo.discountNote}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-red-300 transition-colors">
                  {promo.title}
                </h3>
                <p className="text-xs text-neutral-300 mt-2">
                  {promo.tagline}
                </p>

                {/* Starting Price Box */}
                <div className="my-4 sm:my-5 p-3.5 sm:p-4 rounded-2xl bg-neutral-950/70 border border-neutral-800 text-center">
                  <span className="text-[10px] sm:text-[11px] text-neutral-400 uppercase tracking-wider block">
                    Penawaran Uang Muka
                  </span>
                  <div className="text-xl sm:text-2xl font-black text-amber-400 mt-1">
                    {promo.dpStarting}
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-neutral-400 mt-1 block">
                    Untuk: {promo.applicableModels}
                  </span>
                </div>

                {/* Benefits List */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider block">
                    Benefit & Keuntungan:
                  </span>
                  {promo.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-neutral-800/80">
                <a
                  href={getPromoWhatsAppUrl(promo.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-95 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-transform shadow-lg shadow-red-950/40"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Klaim Promo Ini Sekarang</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Dealer Official Guarantees Strip */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-100 dark:bg-red-600/20 text-red-600 dark:text-red-500 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Garansi Rangka 5 Th</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">Resmi pabrik AHM</p>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Proses 1 Hari</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">Survei leasing instan</p>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Bonus Lengkap</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">Helm + jaket dealer</p>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Gratis Antar</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">Area Blitar Raya</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
