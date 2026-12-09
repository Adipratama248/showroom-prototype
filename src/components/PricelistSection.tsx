'use client';

import React, { useMemo, useState } from 'react';
import { 
  ListOrdered, 
  Download, 
  Info,
  CreditCard
} from 'lucide-react';
import { Motorcycle } from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

interface PricelistSectionProps {
  onSelectCredit: (motor: Motorcycle) => void;
}

export default function PricelistSection({ onSelectCredit }: PricelistSectionProps) {
  const { activeMotorcycles, promo, salesInfo, buildSalesWhatsAppUrl } = useShowroom();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(activeMotorcycles.map((m) => m.category)));
    return ['Semua', ...unique];
  }, [activeMotorcycles]);

  const effectiveCategory = categories.includes(selectedCategory) ? selectedCategory : 'Semua';

  const filtered = activeMotorcycles.filter((m) => {
    if (effectiveCategory === 'Semua') return true;
    return m.category === effectiveCategory;
  });

  const pdfWhatsAppUrl = buildSalesWhatsAppUrl(
    `Halo ${salesInfo.salesShortName}, mohon kirimkan brosur / tabel pricelist ${promo.title} yang terbaru ya.`
  );
  const pdfDownloadUrl = salesInfo.brochureUrl || pdfWhatsAppUrl;
  const hasBrochureFile = Boolean(salesInfo.brochureUrl);

  return (
    <section id="pricelist" className="py-14 sm:py-20 bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-700/60 text-red-600 dark:text-red-400 text-xs font-semibold mb-2 sm:mb-3">
              <ListOrdered className="w-3.5 h-3.5" />
              <span>Daftar Harga OTR Blitar & Jawa Timur</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Pricelist {promo.title}
            </h2>
            <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              Harga OTR, DP bayar, dan angsuran 36x untuk {activeMotorcycles.length} varian motor Honda resmi. Klik Simulasi untuk menghitung sesuai kemampuan Anda.
            </p>
          </div>

          {/* Native <a> tag for PDF Download / Request */}
          <a
            href={pdfDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-100 dark:bg-neutral-800 dark:hover:bg-neutral-700 active:scale-95 border border-slate-200 dark:border-neutral-700 text-slate-800 dark:text-white text-xs font-bold transition-all shadow-sm group"
          >
            <Download className="w-4 h-4 text-red-500 group-hover:translate-y-0.5 transition-transform" />
            <span>{hasBrochureFile ? 'Download Brosur Pricelist (PDF)' : 'Minta Brosur Pricelist (PDF)'}</span>
          </a>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategory(c)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap active:scale-95 transition-all ${
                effectiveCategory === c
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-white dark:bg-neutral-950 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 shadow-sm'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Mobile View: Structured Pricelist Card List (360px - 639px) */}
        <div className="block sm:hidden space-y-3">
          {filtered.map((motor) => (
            <div 
              key={motor.id} 
              className="bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl p-3.5 shadow-sm dark:shadow-lg space-y-3"
            >
              {/* Top Row: Thumbnail + Title & Category */}
              <div className="flex items-center gap-3">
                <img
                  src={motor.image}
                  alt={motor.name}
                  className="w-20 h-16 object-cover rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900 flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-neutral-900 text-slate-600 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800">
                    {motor.category}
                  </span>
                  <h4 className="text-sm font-black text-slate-900 dark:text-white leading-snug mt-1">
                    {motor.name}
                  </h4>
                  <span className="text-[11px] text-slate-500 dark:text-neutral-400">
                    {motor.spec.displacement}
                  </span>
                </div>
              </div>

              {/* Middle Row: Harga OTR & DP / Angsuran (tidak terpotong di layar 360px) */}
              <div className="pt-2.5 border-t border-slate-100 dark:border-neutral-800/80 space-y-2 text-xs">
                <div className="flex items-center justify-between bg-slate-50 dark:bg-neutral-900/70 px-3 py-2 rounded-xl border border-slate-200/80 dark:border-neutral-800">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-neutral-400">Harga Cash OTR</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">{motor.priceFormatted}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 dark:bg-neutral-900/50 px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-neutral-800/80">
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">DP Bayar</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400 text-xs">{motor.dpFormatted}</span>
                  </div>
                  <div className="bg-slate-50 dark:bg-neutral-900/50 px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-neutral-800/80">
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Angsuran 36x</span>
                    <span className="font-bold text-red-600 dark:text-red-400 text-xs">{motor.installmentFormatted}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => onSelectCredit(motor)}
                className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-[0.98] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-transform"
              >
                <CreditCard className="w-4 h-4" />
                <span>Simulasi Kredit Unit Ini</span>
              </button>
            </div>
          ))}

          {/* Mobile Info Footnote */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 flex items-start gap-2 text-[11px] text-slate-500 dark:text-neutral-400">
            <Info className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span>Harga OTR dapat berubah sewaktu-waktu sesuai BBN-KB. Pricelist: {promo.title}.</span>
          </div>
        </div>

        {/* Desktop & Tablet View: Structured Table with Scroll Indicator */}
        <div className="hidden sm:block bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-3xl overflow-hidden shadow-sm dark:shadow-2xl">
          <div className="px-6 py-2.5 bg-slate-100/50 dark:bg-neutral-900/50 border-b border-slate-200 dark:border-neutral-800 text-[11px] text-slate-500 dark:text-neutral-400 flex items-center justify-between xl:hidden">
            <span>💡 Tips: Geser tabel ke samping untuk melihat kolom rincian lengkap di tablet.</span>
            <span className="font-semibold text-red-500">Geser →</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-neutral-800 bg-slate-100/80 dark:bg-neutral-900/80 text-xs font-extrabold uppercase text-slate-600 dark:text-neutral-400 tracking-wider">
                  <th className="py-4 px-6">Model Motor</th>
                  <th className="py-4 px-4">Harga OTR</th>
                  <th className="py-4 px-4">DP Bayar</th>
                  <th className="py-4 px-4">Angs 36x</th>
                  <th className="py-4 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-neutral-800/80 text-xs sm:text-sm">
                {filtered.map((motor) => (
                  <tr 
                    key={motor.id} 
                    className="hover:bg-slate-50 dark:hover:bg-neutral-900/50 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={motor.image}
                          alt={motor.name}
                          className="w-12 h-10 object-cover rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900 flex-shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                            {motor.name}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-neutral-400">{motor.spec.displacement}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-black text-slate-900 dark:text-white">
                      {motor.priceFormatted}
                    </td>
                    <td className="py-4 px-4 font-semibold text-amber-600 dark:text-amber-400">
                      {motor.dpFormatted}
                    </td>
                    <td className="py-4 px-4 font-semibold text-red-600 dark:text-red-400">
                      {motor.installmentFormatted}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectCredit(motor)}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold text-xs transition-colors"
                        >
                          Simulasi
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Notes */}
          <div className="p-4 bg-slate-50 dark:bg-neutral-900/60 border-t border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>Harga dapat berubah sewaktu-waktu sesuai BBN-KB Jawa Timur. Hubungi sales untuk diskon tunai dan penawaran terbaik.</span>
            </div>
            <span className="text-slate-400 dark:text-neutral-500 text-[11px] whitespace-nowrap">
              {promo.title}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
