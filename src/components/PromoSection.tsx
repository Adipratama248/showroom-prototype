'use client';

import React, { useMemo } from 'react';
import { 
  Tag, 
  Gift, 
  CheckCircle2, 
  Clock, 
  MessageCircle,
  ShieldCheck,
  Flame
} from 'lucide-react';
import { Promotion } from '@/data/promotions';
import { formatRupiah } from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

export default function PromoSection() {
  const { activeMotorcycles, promo, salesInfo, buildSalesWhatsAppUrl } = useShowroom();

  const { lowestPriceMotor, lowestDp, lowestDpMotor, lowestInstallment, promotions } = useMemo(() => {
    const list = activeMotorcycles;
    const lowestPrice =
      list.length > 0
        ? list.reduce((min, m) => (m.price < min.price ? m : min), list[0])
        : null;
    const minDp = list.length > 0 ? Math.min(...list.map((m) => m.dpMin)) : 0;
    const minDpMotor = list.find((m) => m.dpMin === minDp) ?? lowestPrice;
    const minInstallment = list.length > 0 ? Math.min(...list.map((m) => m.installment36)) : 0;
    const sales = salesInfo.salesShortName;

    const cards: Promotion[] = [
      {
        id: 'promo-tunai',
        title: promo.points[0] || 'Tunai Pasti Dapat Diskon Maksimal',
        tagline: 'Beli cash di Honda Blitar, tanyakan diskon terbaik untuk unit pilihan Anda',
        badge: 'Pembelian Tunai',
        discountNote: promo.title,
        highlightLabel: 'Harga OTR Mulai',
        highlightValue: formatRupiah(lowestPrice?.price ?? 0),
        benefits: [
          'Diskon maksimal khusus pembelian tunai',
          `Harga OTR mulai ${formatRupiah(lowestPrice?.price ?? 0)}${lowestPrice ? ` (${lowestPrice.name})` : ''}`,
          `${list.length} varian: BeAT, Scoopy, Vario, Stylo 160, dan PCX 160`,
          `Konsultasi dan nego langsung dengan ${sales}`,
        ],
        bannerBg: 'from-red-900 via-neutral-900 to-black',
        accentColor: 'border-red-600',
        applicableModels: 'BeAT, Scoopy, Vario, Stylo 160, PCX 160',
      },
      {
        id: 'promo-angsuran',
        title: promo.points[1] || 'Angsuran Menyesuaikan Kemampuan',
        tagline: 'Pilih DP dan tenor yang pas untuk Anda, angsuran 36x mulai ringan',
        badge: 'Kredit Angsuran 36x',
        discountNote: `DP mulai ${formatRupiah(minDp)}`,
        highlightLabel: 'DP Bayar Mulai',
        highlightValue: formatRupiah(minDp),
        benefits: [
          `DP bayar mulai ${formatRupiah(minDp)}${minDpMotor ? ` (${minDpMotor.name})` : ''}`,
          `Angsuran 36x mulai ${formatRupiah(minInstallment)} per bulan`,
          'Besar DP dan tenor bisa disesuaikan dengan kemampuan',
          'Hitung sendiri di kalkulator simulasi kredit',
        ],
        bannerBg: 'from-amber-950 via-zinc-900 to-black',
        accentColor: 'border-amber-500',
        applicableModels: 'BeAT, Scoopy, Vario, Stylo 160, PCX 160',
      },
      {
        id: 'promo-tukar-tambah',
        title: promo.points[2] || 'Tukar Tambah Segala Merk',
        tagline: 'Punya kendaraan lama? Tukar dengan Honda baru pilihan Anda',
        badge: 'Tukar Tambah',
        discountNote: 'Semua merk kendaraan',
        highlightLabel: 'Tukar Tambah',
        highlightValue: 'Segala Merk',
        benefits: [
          'Kendaraan lama dari segala merk bisa ditukar tambah',
          `Hubungi ${sales} untuk informasi taksiran kendaraan lama`,
          'Konsultasi langsung via WhatsApp',
        ],
        bannerBg: 'from-blue-950 via-slate-900 to-black',
        accentColor: 'border-blue-500',
        applicableModels: 'BeAT, Scoopy, Vario, Stylo 160, PCX 160',
      },
    ];

    return {
      lowestPriceMotor: lowestPrice,
      lowestDp: minDp,
      lowestDpMotor: minDpMotor,
      lowestInstallment: minInstallment,
      promotions: cards,
    };
  }, [activeMotorcycles, promo, salesInfo.salesShortName]);

  void lowestPriceMotor;
  void lowestDpMotor;

  const getPromoWhatsAppUrl = (promoTitle: string) =>
    buildSalesWhatsAppUrl(
      `Halo ${salesInfo.salesShortName}, saya tertarik dengan ${promo.title}:\n` +
      `"${promoTitle}"\n` +
      `Mohon info detail dan ketersediaan unitnya ya.`
    );

  return (
    <section id="promo" className="py-14 sm:py-20 bg-slate-100 dark:bg-neutral-950 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Promo Honda Akhir Tahun */}
        <div className="bg-gradient-to-r from-red-950 via-neutral-900 to-red-950 border border-red-700/50 rounded-3xl p-5 sm:p-8 mb-12 sm:mb-16 shadow-2xl relative overflow-hidden text-white">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/30 border border-red-500/50 text-red-300 text-xs font-bold">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>PENAWARAN RESMI AKHIR TAHUN</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                {promo.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300">
                {promo.subtitle}
              </p>
            </div>

            {/* 3 Poin Keunggulan Promo */}
            <div className="w-full lg:w-auto lg:min-w-[340px] space-y-2.5">
              <ul className="space-y-2">
                {promo.points.map((point, idx) => (
                  <li
                    key={`${idx}-${point}`}
                    className="flex items-start gap-2.5 bg-neutral-950/70 border border-neutral-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white"
                  >
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href={getPromoWhatsAppUrl(promo.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 active:scale-95 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-transform shadow-lg shadow-emerald-950/30"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Konsultasi &amp; Nego via WhatsApp</span>
              </a>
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
            Pilih cara pembelian yang sesuai dengan kemampuan Anda: tunai, kredit, atau tukar tambah.
          </p>
        </div>

        {/* Promotion Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {promotions.map((item) => (
            <div
              key={item.id}
              className={`bg-gradient-to-b ${item.bannerBg} border ${item.accentColor} rounded-3xl p-5 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group text-white`}
            >
              <div>
                {/* Top Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-white text-neutral-950 shadow-md">
                    {item.badge}
                  </span>
                  <span className="text-xs font-semibold text-amber-300 text-right">
                    {item.discountNote}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-red-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-300 mt-2">
                  {item.tagline}
                </p>

                {/* Highlight Box */}
                <div className="my-4 sm:my-5 p-3.5 sm:p-4 rounded-2xl bg-neutral-950/70 border border-neutral-800 text-center">
                  <span className="text-[10px] sm:text-[11px] text-neutral-400 uppercase tracking-wider block">
                    {item.highlightLabel}
                  </span>
                  <div className="text-xl sm:text-2xl font-black text-amber-400 mt-1">
                    {item.highlightValue}
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-neutral-400 mt-1 block">
                    Untuk: {item.applicableModels}
                  </span>
                </div>

                {/* Benefits List */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider block">
                    Keuntungan:
                  </span>
                  {item.benefits.map((b, idx) => (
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
                  href={getPromoWhatsAppUrl(item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-95 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-transform shadow-lg shadow-red-950/40"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Tanya Promo Ini Sekarang</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Ringkasan Pricelist Strip */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-100 dark:bg-red-600/20 text-red-600 dark:text-red-500 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">{activeMotorcycles.length} Varian Resmi</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">BeAT, Scoopy, Vario, Stylo, PCX</p>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">DP Mulai {formatRupiah(lowestDp)}</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">Sesuai varian pilihan</p>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Angsuran 36x</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">Mulai {formatRupiah(lowestInstallment)} per bulan</p>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3 shadow-sm">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white">Konsultasi Langsung</h5>
              <p className="text-[10px] text-slate-500 dark:text-neutral-400">WhatsApp {salesInfo.salesShortName}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
