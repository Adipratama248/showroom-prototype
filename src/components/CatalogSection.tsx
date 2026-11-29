'use client';

import React, { useState } from 'react';
import { 
  Grid3X3, 
  Search, 
  X,
  FileText, 
  CreditCard, 
  Gauge, 
  Fuel, 
  MessageCircle
} from 'lucide-react';
import { MOTORCYCLES, Motorcycle } from '@/data/motorcycles';

interface CatalogSectionProps {
  onSelectDetail: (motor: Motorcycle) => void;
  onSelectCredit: (motor: Motorcycle) => void;
}

const CATEGORIES = [
  'Semua Kategori',
  'Matic Premium',
  'Matic Fashion',
  'Sport Bike',
  'Bebek/Cub',
  'Electric (EV)'
];

export default function CatalogSection({
  onSelectDetail,
  onSelectCredit
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMotors = MOTORCYCLES.filter((motor) => {
    const matchesCategory =
      selectedCategory === 'Semua Kategori' || motor.category === selectedCategory;
    const matchesSearch =
      motor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      motor.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      motor.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getWhatsAppLink = (motor: Motorcycle) => {
    const text = encodeURIComponent(
      `Halo Mas Dimas (Honda Blitar), saya ingin tanya promo & ketersediaan unit ${motor.name} (Harga OTR ${motor.priceFormatted}). Apakah unitnya ready stock?`
    );
    return `https://wa.me/6281234567890?text=${text}`;
  };

  return (
    <section id="katalog" className="py-14 sm:py-20 bg-slate-100 dark:bg-neutral-900 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-700/60 text-red-600 dark:text-red-400 text-xs font-semibold mb-2 sm:mb-3">
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>Pilihan Lengkap Motor Honda 2026</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Katalog Motor Honda Terbaru
            </h2>
            <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-base mt-1.5 sm:mt-2 max-w-2xl leading-relaxed">
              Semua unit bergaransi resmi AHM dengan layanan purna jual AHASS terlengkap di Blitar Raya.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari model motor (PCX, Scoopy, CBR)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] bg-white dark:bg-neutral-950 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl pl-10 pr-10 py-3 sm:py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none transition-colors shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[34px] min-h-[34px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (Scrollable on Mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 sm:mb-8 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap active:scale-95 transition-all select-none ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'bg-white dark:bg-neutral-950/80 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Motorcycle Grid Cards */}
        {filteredMotors.length === 0 ? (
          <div className="text-center py-12 sm:py-16 bg-white dark:bg-neutral-950 rounded-2xl border border-slate-200 dark:border-neutral-800 px-4 shadow-sm">
            <p className="text-slate-500 dark:text-neutral-400 text-sm sm:text-base font-semibold">
              Tidak ada motor yang cocok dengan pencarian &quot;{searchQuery}&quot;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua Kategori');
              }}
              className="mt-3 px-5 py-3 bg-red-600 text-white text-xs font-bold rounded-xl active:scale-95 transition-transform"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredMotors.map((motor) => (
              <div
                key={motor.id}
                className="bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800/90 hover:border-slate-300 dark:hover:border-neutral-700 rounded-3xl overflow-hidden shadow-sm dark:shadow-xl hover:shadow-lg dark:hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Banner */}
                  <div className="relative aspect-[16/10] sm:h-48 w-full bg-slate-100 dark:bg-neutral-900 overflow-hidden border-b border-slate-100 dark:border-neutral-900">
                    <img
                      src={motor.image}
                      alt={motor.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 dark:from-neutral-950 via-transparent to-transparent pointer-events-none" />

                    {/* Badges on Top */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md bg-white/95 dark:bg-neutral-950/90 backdrop-blur-md text-slate-800 dark:text-neutral-200 border border-slate-200 dark:border-neutral-700 shadow-sm">
                        {motor.category}
                      </span>
                      {motor.badge && (
                        <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-md bg-red-600 text-white shadow-md">
                          {motor.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-4 sm:p-5 space-y-3 sm:space-y-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-1">
                        {motor.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1 line-clamp-2">
                        {motor.tagline}
                      </p>

                      {/* Quick Specs Pill */}
                      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-neutral-900 text-[11px] text-slate-700 dark:text-neutral-300">
                        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-neutral-900/60 p-2 rounded-lg border border-slate-200 dark:border-neutral-800">
                          <Gauge className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                          <span className="truncate">{motor.spec.displacement}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-neutral-900/60 p-2 rounded-lg border border-slate-200 dark:border-neutral-800">
                          <Fuel className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                          <span className="truncate">{motor.spec.fuelCapacity}</span>
                        </div>
                      </div>
                    </div>

                    {/* Pricing Details */}
                    <div className="bg-slate-50 dark:bg-neutral-900/90 p-3 sm:p-3.5 rounded-2xl border border-slate-200 dark:border-neutral-800">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-neutral-400 uppercase font-semibold">Harga OTR:</span>
                        <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                          {motor.priceFormatted}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-slate-200 dark:border-neutral-800/80">
                        <span className="text-amber-600 dark:text-amber-400 font-bold">DP: {motor.dpFormatted}</span>
                        <span className="text-red-600 dark:text-red-400 font-bold">{motor.installmentFormatted}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile-Friendly Action Buttons */}
                <div className="p-4 sm:p-5 pt-0 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectDetail(motor)}
                      className="min-h-[46px] w-full flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-slate-100 dark:bg-neutral-900 hover:bg-slate-200 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 text-xs font-bold active:scale-95 transition-all"
                    >
                      <FileText className="w-4 h-4 text-slate-500 dark:text-neutral-400" />
                      <span>Detail Spek</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectCredit(motor)}
                      className="min-h-[46px] w-full flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold shadow-md shadow-red-950/20 active:scale-95 transition-all"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Ajukan Kredit</span>
                    </button>
                  </div>

                  {/* Fast Direct WhatsApp Link */}
                  <a
                    href={getWhatsAppLink(motor)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 text-xs font-bold active:scale-95 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-600 dark:fill-emerald-400 text-emerald-600 dark:text-emerald-400" />
                    <span>Tanya Unit Ini via WA</span>
                  </a>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
