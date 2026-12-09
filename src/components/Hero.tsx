'use client';

import React, { useMemo, useState } from 'react';
import { 
  MessageCircle, 
  Sparkles, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Calendar 
} from 'lucide-react';
import {
  MOTOR_FAMILIES,
  formatRupiah,
} from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

export default function Hero() {
  const { heroMotorcycles, activeMotorcycles, promo, salesInfo } = useShowroom();
  const [activeModelIndex, setActiveModelIndex] = useState(0);

  const heroModels = useMemo(() => {
    const familyMap = new Map(MOTOR_FAMILIES.map((f) => [f.id, f]));
    return heroMotorcycles.map((motor) => {
      const family = familyMap.get(motor.family);
      const familyVariantCount = activeMotorcycles.filter((m) => m.family === motor.family).length;
      const sameFamilyHeroCount = heroMotorcycles.filter((m) => m.family === motor.family).length;
      const shortLabel =
        sameFamilyHeroCount > 1
          ? `${family?.shortLabel ?? motor.category.replace(/^Honda\s+/i, '')} ${motor.variant}`.toUpperCase()
          : (family?.shortLabel ?? motor.name.replace(/^Honda\s+/i, '')).toUpperCase();

      return {
        id: motor.id,
        shortLabel,
        name: motor.name,
        tag: family?.heroTag ?? motor.category,
        price: formatRupiah(motor.price),
        priceNote: `${motor.name} · ${familyVariantCount} varian`,
        dp: formatRupiah(motor.dpMin),
        angsuran: formatRupiah(motor.installment36),
        image: motor.image,
        highlights: family?.highlights ?? motor.spec.features.slice(0, 3),
      };
    });
  }, [heroMotorcycles, activeMotorcycles]);

  const safeIndex = activeModelIndex < heroModels.length ? activeModelIndex : 0;
  const currentModel = heroModels[safeIndex];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="beranda" className="relative overflow-hidden bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-white pt-5 pb-12 lg:pt-8 lg:pb-16 transition-colors">
      {/* Decorative Glow Backgrounds */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 dark:bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] dark:bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:24px_24px] opacity-25 dark:opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headlines, Sales Agent & CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            
            {/* Dealer Badge & Sales Counter Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 dark:bg-red-950/70 border border-red-200 dark:border-red-700/50 text-red-700 dark:text-red-300 text-xs font-semibold backdrop-blur-sm shadow-sm">
              <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
              <span>{promo.title} · Dealer Resmi Honda Blitar</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.18] sm:leading-[1.15] text-slate-900 dark:text-white">
              Bawa Pulang Motor Honda Idaman,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-amber-500 dark:from-red-500 dark:via-red-400 dark:to-amber-400">
                {promo.title}!
              </span>
            </h1>

            {/* Subheadline & Value Proposition */}
            <p className="text-slate-600 dark:text-neutral-300 text-sm sm:text-lg leading-relaxed max-w-xl">
              {promo.subtitle}
            </p>

            {/* Sales Counter Identification Card */}
            <div className="flex items-center gap-3.5 p-3.5 bg-white/90 dark:bg-neutral-900/80 border border-slate-200 dark:border-neutral-800 rounded-2xl max-w-md shadow-md dark:shadow-lg backdrop-blur-sm">
              <div className="relative flex-shrink-0">
                {salesInfo.avatarUrl ? (
                  <img
                    src={salesInfo.avatarUrl}
                    alt={salesInfo.salesName}
                    className="w-12 h-12 rounded-full object-cover shadow-md border-2 border-red-500/40"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-red-400 flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {salesInfo.initials}
                  </div>
                )}
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-neutral-900" title="Online Sekarang" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{salesInfo.salesName}</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                    Online
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-neutral-400">
                  {salesInfo.salesRole} • {salesInfo.dealerName}
                </p>
              </div>
            </div>

            {/* Action Buttons (CTAs) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('kontak')}
                className="min-h-[48px] flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-[0.98] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-red-600/30 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>Pesan Test Drive / SPK</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={salesInfo.defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] flex items-center justify-center gap-2 bg-white hover:bg-slate-100 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-700 hover:border-emerald-500/50 active:scale-[0.98] text-slate-800 dark:text-white font-bold px-6 py-3.5 rounded-xl shadow-sm transition-all group"
              >
                <MessageCircle className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span>Hubungi WhatsApp</span>
              </a>
            </div>

            {/* 3 Poin Keunggulan Promo */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-4 border-t border-slate-200 dark:border-neutral-800/80">
              {promo.points.map((point, idx) => (
                <li
                  key={`${idx}-${point}`}
                  className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-neutral-300 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-px" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

          </div>

          {/* Right Column: Dynamic Visual Showcase of Featured Motor */}
          {currentModel && (
          <div className="lg:col-span-6 relative mt-4 lg:mt-0 pb-2 sm:pb-8">
            
            {/* Model Card Container */}
            <div className="relative rounded-3xl bg-white/95 dark:bg-gradient-to-b dark:from-neutral-900/90 dark:to-neutral-950/90 border border-slate-200 dark:border-neutral-800 p-4 sm:p-6 shadow-xl dark:shadow-2xl backdrop-blur-xl">
              
              {/* Top Banner inside card */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-lg uppercase tracking-wider shadow-sm">
                    {currentModel.tag}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] sm:text-xs text-slate-500 dark:text-neutral-400">Harga OTR Mulai</div>
                  <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">{currentModel.price}</div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400">{currentModel.priceNote}</div>
                </div>
              </div>

              {/* Motorcycle Photo Display */}
              <div className="relative aspect-[16/10] sm:h-72 w-full rounded-2xl overflow-hidden group bg-slate-100 dark:bg-neutral-950 flex items-center justify-center border border-slate-200 dark:border-neutral-800">
                <img
                  src={currentModel.image}
                  alt={currentModel.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 dark:from-neutral-950/90 via-transparent to-transparent pointer-events-none" />

                {/* Overlaid specs pill */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 pointer-events-none">
                  {currentModel.highlights.map((h, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-slate-200 dark:border-neutral-700/80 text-slate-900 dark:text-neutral-200 rounded-md shadow-sm"
                    >
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Financing Quick Info */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-3.5 p-3 bg-slate-50 dark:bg-neutral-950/60 rounded-xl border border-slate-200 dark:border-neutral-800 text-center">
                <div>
                  <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-neutral-400 uppercase font-semibold">DP Bayar Mulai</div>
                  <div className="text-xs sm:text-base font-bold text-amber-600 dark:text-amber-400">{currentModel.dp}</div>
                </div>
                <div className="border-l border-slate-200 dark:border-neutral-800">
                  <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-neutral-400 uppercase font-semibold">Angsuran 36x Mulai</div>
                  <div className="text-xs sm:text-base font-bold text-red-600 dark:text-red-400">{currentModel.angsuran}</div>
                </div>
              </div>

              {/* Model Switcher Tabs */}
              <div className="mt-3.5 pt-3.5 border-t border-slate-200 dark:border-neutral-800/80 flex items-center justify-between gap-2 sm:mb-8">
                <span className="text-xs text-slate-500 dark:text-neutral-400 font-medium hidden sm:inline">Pilih Varian:</span>
                <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:justify-end sm:gap-2 w-full sm:w-auto">
                  {heroModels.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveModelIndex(idx)}
                      className={`min-h-[44px] sm:min-h-[42px] px-2.5 sm:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap active:scale-95 transition-all select-none ${
                        safeIndex === idx
                          ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                          : 'bg-slate-100 dark:bg-neutral-800/80 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-neutral-700'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Floating Trust Badge */}
            <div className="hidden sm:flex absolute -bottom-6 left-6 bg-white/95 dark:bg-neutral-900/95 border border-slate-200 dark:border-neutral-700/80 p-3 rounded-2xl shadow-xl items-center gap-3 backdrop-blur-md z-20">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 dark:text-amber-400 flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Dealer Honda Terbaik Blitar</p>
                <p className="text-[10px] text-slate-500 dark:text-neutral-400">Kepuasan Pelanggan 4.9/5.0 ★★★★★</p>
              </div>
            </div>

          </div>
          )}

        </div>
      </div>
    </section>
  );
}
