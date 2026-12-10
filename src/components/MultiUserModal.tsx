'use client';

import React, { useState } from 'react';
import { 
  X, 
  Users, 
  UserCheck, 
  Briefcase, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  Bike,
  Sparkles
} from 'lucide-react';

import { useShowroom } from '@/context/ShowroomContext';

interface MultiUserModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type UserRole = 'customer' | 'sales' | 'manager';

export default function MultiUserModal({ isOpen, onClose }: MultiUserModalProps) {
  const { salesInfo } = useShowroom();
  const [activeRole, setActiveRole] = useState<UserRole>('sales');

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-slate-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950/80 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white shadow-md">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-xl font-black">
                  Arsitektur & Portal Multi-User Showroom
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-red-600 text-white rounded-md">
                  Preview RBAC
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-neutral-400">
                Simulasi 3 Role Pengguna Utama pada Dealer Resmi Honda
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[42px] min-h-[42px] rounded-xl bg-slate-200 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300 hover:text-black dark:hover:text-white flex items-center justify-center active:scale-95 transition-transform"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Selector Tabs */}
        <div className="p-4 sm:p-6 pb-2 border-b border-slate-200 dark:border-neutral-800 bg-slate-100/70 dark:bg-neutral-950/50 flex-shrink-0">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setActiveRole('customer')}
              className={`p-3 rounded-2xl flex flex-col items-center sm:flex-row sm:items-center justify-center gap-2 text-xs font-bold transition-all border ${
                activeRole === 'customer'
                  ? 'bg-white dark:bg-neutral-900 border-red-500 text-red-600 dark:text-red-400 shadow-md'
                  : 'bg-transparent border-transparent text-slate-500 dark:text-neutral-400 hover:bg-white/50 dark:hover:bg-neutral-900/50'
              }`}
            >
              <UserCheck className="w-4 h-4 flex-shrink-0" />
              <span>1. Customer (Pembeli)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveRole('sales')}
              className={`p-3 rounded-2xl flex flex-col items-center sm:flex-row sm:items-center justify-center gap-2 text-xs font-bold transition-all border ${
                activeRole === 'sales'
                  ? 'bg-white dark:bg-neutral-900 border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-md'
                  : 'bg-transparent border-transparent text-slate-500 dark:text-neutral-400 hover:bg-white/50 dark:hover:bg-neutral-900/50'
              }`}
            >
              <Briefcase className="w-4 h-4 flex-shrink-0" />
              <span>2. {salesInfo.salesRole} ({salesInfo.salesShortName})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveRole('manager')}
              className={`p-3 rounded-2xl flex flex-col items-center sm:flex-row sm:items-center justify-center gap-2 text-xs font-bold transition-all border ${
                activeRole === 'manager'
                  ? 'bg-white dark:bg-neutral-900 border-amber-500 text-amber-600 dark:text-amber-400 shadow-md'
                  : 'bg-transparent border-transparent text-slate-500 dark:text-neutral-400 hover:bg-white/50 dark:hover:bg-neutral-900/50'
              }`}
            >
              <TrendingUp className="w-4 h-4 flex-shrink-0" />
              <span>3. Manager / Dealer Owner</span>
            </button>
          </div>
        </div>

        {/* Modal Body / Role Content Preview */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* ROLE 1: CUSTOMER PORTAL */}
          {activeRole === 'customer' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/40 text-xs">
                <span className="font-bold text-red-600 dark:text-red-400 block mb-1">
                  Fitur untuk Calon Pembeli & Pelanggan:
                </span>
                Tracking berkas pesanan (SPK), riwayat simulasi kredit, serta pengingat servis gratis KPB 1-4 di bengkel resmi AHASS.
              </div>

              {/* Order Tracking Widget Demo */}
              <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Bike className="w-5 h-5 text-red-500" />
                    <div>
                      <h4 className="font-extrabold text-sm">Tracking Status SPK Pesanan</h4>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">No. Registrasi: SPK-BLT-2026-088</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                    Proses Pengiriman Unit
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">14 Nov 2026 - Pengajuan Berkas Disetujui (ACC FIFGROUP)</span>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">Unit: New Honda PCX 160 ABS (Matte Blue) • DP Rp 2.500.000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">16 Nov 2026 - PDI & Kelengkapan Aksesoris (Helm + Jaket)</span>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">Inspeksi mekanik AHASS selesai 100%.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-xs text-amber-600 dark:text-amber-400">
                    <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 animate-spin" />
                    <div>
                      <span className="font-bold">Hari Ini - Unit Sedang Menuju Rumah Konsumen</span>
                      <p className="text-[11px] text-slate-500 dark:text-neutral-400">Driver Pick-up: Pak Joko (Estimasi tiba: 14.30 WIB)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ROLE 2: SALES COUNTER PORTAL */}
          {activeRole === 'sales' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 text-xs">
                <span className="font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                  Fitur untuk {salesInfo.salesRole} ({salesInfo.salesName}):
                </span>
                Menerima notifikasi leads baru secara real-time dari formulir website, mengelola prospek calon pembeli, serta melacak komisi penjualan.
              </div>

              {/* Leads Table Demo */}
              <div className="rounded-2xl border border-slate-200 dark:border-neutral-800 overflow-hidden bg-slate-50 dark:bg-neutral-950">
                <div className="p-3 border-b border-slate-200 dark:border-neutral-800 flex items-center justify-between text-xs">
                  <span className="font-bold">📥 Leads Masuk Hari Ini (3 Prospek Baru)</span>
                  <span className="text-[11px] text-emerald-500 font-semibold">Semua dari Landing Page</span>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-neutral-800 text-xs">
                  <div className="p-3 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors">
                    <div>
                      <span className="font-bold block">Pak Hendra Gunawan (0812-9988-xxxx)</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">Minat: New PCX 160 ABS • Kredit DP 2.5 Jt • Blitar Kota</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      Sudah di-WA
                    </span>
                  </div>
                  <div className="p-3 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors">
                    <div>
                      <span className="font-bold block">Ibu Ratna Dewi (0857-4433-xxxx)</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">Minat: Scoopy Prestige White • Cash • Sananwetan</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                      Perlu Follow-up
                    </span>
                  </div>
                  <div className="p-3 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors">
                    <div>
                      <span className="font-bold block">Aditya Pratama (0878-1122-xxxx)</span>
                      <span className="text-[11px] text-slate-500 dark:text-neutral-400">Minat: CRF 150L • Kredit DP 3 Jt • Wlingi</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                      Jadwal Test Drive
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ROLE 3: MANAGER / OWNER PORTAL */}
          {activeRole === 'manager' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-xs">
                <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">
                  Fitur untuk Dealer Owner / Showroom Manager:
                </span>
                Melihat analitik omset, efisiensi konversi website, stok unit di gudang, serta memantau performa masing-masing sales counter.
              </div>

              {/* KPI Metrics Demo */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800">
                  <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-neutral-400 block">Total Unit Terjual</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 block">48 Unit</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">+14% dari bulan lalu</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800">
                  <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-neutral-400 block">Estimasi Omset</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 block">Rp 1.48 M</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">Target 88% Tercapai</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-neutral-400 block">Top Sales Bulan Ini</span>
                  <span className="text-sm sm:text-base font-black text-amber-500 mt-1 block">{salesInfo.salesName}</span>
                  <span className="text-[10px] text-slate-500 dark:text-neutral-400">18 Unit Berhasil Closing</span>
                </div>
              </div>
            </div>
          )}

          {/* Architectural Recommendation Note */}
          <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-neutral-700 bg-slate-50/50 dark:bg-neutral-950/40 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-neutral-200">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Rekomendasi Arsitektur Database & Autentikasi:
            </div>
            <ul className="space-y-1 text-slate-600 dark:text-neutral-400 list-disc list-inside text-[11px] leading-relaxed">
              <li><strong>Auth:</strong> NextAuth (Auth.js) v5 dengan Role-Based Access Control (RBAC).</li>
              <li><strong>Database:</strong> PostgreSQL (Supabase / Neon) dengan relasi tabel: <code>users</code>, <code>motorcycles</code>, <code>leads</code>, <code>orders_spk</code>.</li>
              <li><strong>Webhook WhatsApp:</strong> Notifikasi otomatis ke nomor WhatsApp sales saat ada form order baru via Fonnte / Twilio / Baileys.</li>
            </ul>
          </div>

        </div>

        {/* Footer Modal */}
        <div className="p-4 bg-slate-100 dark:bg-neutral-950 border-t border-slate-200 dark:border-neutral-800 flex items-center justify-between text-xs text-slate-500 dark:text-neutral-400 flex-shrink-0">
          <span>Showroom Bintang Motor Architecture Plan</span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-white rounded-xl font-bold transition-all active:scale-95"
          >
            Tutup Preview
          </button>
        </div>
      </div>
    </div>
  );
}
