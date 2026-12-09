'use client';

import React from 'react';
import { MessageCircle, Calculator } from 'lucide-react';
import { useShowroom } from '@/context/ShowroomContext';

export default function StickyMobileBar() {
  const { salesInfo } = useShowroom();
  const scrollToCreditSimulation = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('simulasi-kredit');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside 
      aria-label="Aksi Cepat Mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-neutral-800/90 px-3 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:px-4 sm:py-3 shadow-[0_-8px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.8)] transition-colors"
    >
      <div className="max-w-md mx-auto grid grid-cols-12 gap-2 sm:gap-3 items-center">
        
        {/* Tombol 1: Simulasi Kredit (5 Kolom) */}
        <button
          type="button"
          onClick={scrollToCreditSimulation}
          className="col-span-5 min-h-[46px] flex items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 border border-slate-300 dark:border-neutral-700/80 active:scale-95 text-slate-800 dark:text-neutral-100 font-bold text-xs transition-transform"
        >
          <Calculator className="w-4 h-4 text-red-500 flex-shrink-0" />
          <span className="truncate">Simulasi Kredit</span>
        </button>

        {/* Tombol 2: Chat WhatsApp Sales (7 Kolom) */}
        <a
          href={salesInfo.defaultWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-7 min-h-[46px] flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 active:scale-95 text-white font-extrabold text-xs shadow-lg shadow-emerald-950/20 transition-transform"
        >
          <MessageCircle className="w-4 h-4 fill-white flex-shrink-0" />
          <span className="truncate">Chat WhatsApp Sales</span>
        </a>

      </div>
    </aside>
  );
}
