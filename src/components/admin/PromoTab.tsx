'use client';

import React, { useState } from 'react';
import { Save, CheckCircle2, Sparkles, Flame, Calendar, Loader2 } from 'lucide-react';
import { useShowroom } from '@/context/ShowroomContext';

interface PromoTabProps {
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

export default function PromoTab({ onNotify }: PromoTabProps) {
  const { promo, updatePromo } = useShowroom();

  const [title, setTitle] = useState(promo.title);
  const [subtitle, setSubtitle] = useState(promo.subtitle);
  const [point1, setPoint1] = useState(promo.points[0]);
  const [point2, setPoint2] = useState(promo.points[1]);
  const [point3, setPoint3] = useState(promo.points[2]);
  const [endDate, setEndDate] = useState(promo.endDate ?? '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updatePromo({
        title: title.trim() || promo.title,
        subtitle: subtitle.trim() || promo.subtitle,
        points: [
          point1.trim() || promo.points[0],
          point2.trim() || promo.points[1],
          point3.trim() || promo.points[2],
        ],
        endDate: endDate || undefined,
      });
      onNotify('Konten promo berhasil disimpan & langsung tampil di website!');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal menyimpan promo ke database.',
        'error'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Form Column */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900">
            Edit Promo Utama Showroom
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Judul, sub-judul, dan 3 poin ini tampil di bagian atas Hero dan Banner Promo website.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          <div className="sm:col-span-8">
            <label htmlFor="promo-title" className="block text-xs font-bold text-slate-700 mb-1.5">
              Judul Promo Utama
            </label>
            <input
              id="promo-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: PROMO HONDA AKHIR TAHUN"
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-bold text-slate-900 outline-none transition-colors"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="promo-end-date" className="block text-xs font-bold text-slate-700 mb-1.5">
              Berlaku Sampai
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="promo-end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full min-h-[46px] pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-semibold text-slate-900 outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="promo-subtitle" className="block text-xs font-bold text-slate-700 mb-1.5">
            Sub-Judul Promo
          </label>
          <textarea
            id="promo-subtitle"
            rows={3}
            required
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Tulis deskripsi singkat penawaran promo..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none transition-colors"
          />
        </div>

        <div className="space-y-3 pt-1">
          <span className="block text-xs font-bold text-slate-700">
            3 Poin Keunggulan Promo
          </span>

          <div>
            <label htmlFor="promo-p1" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Poin Keunggulan 1
            </label>
            <input
              id="promo-p1"
              type="text"
              required
              value={point1}
              onChange={(e) => setPoint1(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
            />
          </div>

          <div>
            <label htmlFor="promo-p2" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Poin Keunggulan 2
            </label>
            <input
              id="promo-p2"
              type="text"
              required
              value={point2}
              onChange={(e) => setPoint2(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
            />
          </div>

          <div>
            <label htmlFor="promo-p3" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Poin Keunggulan 3
            </label>
            <input
              id="promo-p3"
              type="text"
              required
              value={point3}
              onChange={(e) => setPoint3(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md shadow-red-600/20 transition-all disabled:opacity-60"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan Promo'}</span>
          </button>
        </div>
      </form>

      {/* Live Preview Column */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
          <Sparkles className="w-3.5 h-3.5 text-red-500" />
          <span>Preview Banner di Website</span>
        </div>

        <div className="bg-gradient-to-br from-red-950 via-neutral-900 to-red-950 border border-red-800/60 rounded-3xl p-5 text-white shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/30 border border-red-500/40 text-red-200 text-[10px] font-bold">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>PENAWARAN RESMI</span>
            </div>
            {endDate && (
              <span className="text-[10px] font-semibold text-amber-300">
                s/d {endDate}
              </span>
            )}
          </div>

          <div>
            <h3 className="text-xl font-black tracking-tight leading-snug">
              {title || 'Judul Promo Utama'}
            </h3>
            <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
              {subtitle || 'Sub-judul promo akan tampil di sini.'}
            </p>
          </div>

          <ul className="space-y-2 pt-1">
            {[point1, point2, point3].map((pt, i) => (
              <li
                key={i}
                className="flex items-start gap-2 bg-neutral-950/70 border border-neutral-800 rounded-xl px-3 py-2 text-xs font-semibold text-white"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{pt || `Poin keunggulan ${i + 1}`}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
