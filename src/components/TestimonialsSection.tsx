'use client';

import React from 'react';
import { Star, Quote, CheckCircle, HeartHandshake } from 'lucide-react';
import { TESTIMONIALS } from '@/data/promotions';
import { SHOWROOM_INFO } from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

export default function TestimonialsSection() {
  const { salesInfo } = useShowroom();
  const formatComment = (comment: string) => {
    const activeSales = salesInfo.salesShortName.trim() || SHOWROOM_INFO.salesShortName;
    const activeDealer = salesInfo.dealerName.trim() || SHOWROOM_INFO.name;
    return comment
      .replaceAll(SHOWROOM_INFO.salesShortName, activeSales)
      .replaceAll('Oca Motor Honda Blitar', activeDealer);
  };
  return (
    <section className="py-14 sm:py-20 bg-slate-100 dark:bg-neutral-950 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-700/60 text-red-600 dark:text-red-400 text-xs font-semibold mb-2 sm:mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Kepuasan Pelanggan Adalah Prioritas Kami</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Pengalaman Pelanggan {salesInfo.dealerName}
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-base mt-2">
            Ratusan unit motor Honda telah kami serahkan ke tangan konsumen dengan proses cepat, transparan, dan tanpa ribet.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-neutral-900/80 border border-slate-200 dark:border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-sm dark:shadow-xl flex flex-col justify-between hover:border-slate-300 dark:hover:border-neutral-700 transition-colors"
            >
              <div>
                {/* Rating Stars & Quote */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-slate-200 dark:text-neutral-800" />
                </div>

                <p className="text-slate-600 dark:text-neutral-300 text-xs sm:text-sm leading-relaxed italic">
                  &ldquo;{formatComment(t.comment)}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-3.5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-red-500/50"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    {t.name}
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                    {t.city} • <span className="text-amber-600 dark:text-amber-400 font-semibold">{t.motorcycle}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
