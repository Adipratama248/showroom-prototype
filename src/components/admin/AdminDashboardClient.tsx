'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bike,
  Tag,
  UserCircle,
  Users,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useShowroom } from '@/context/ShowroomContext';
import { createClient } from '@/lib/supabase/client';
import { clearAdminActivity } from '@/components/admin/IdleLogoutGuard';
import UnitsTab from '@/components/admin/UnitsTab';
import PromoTab from '@/components/admin/PromoTab';
import ProfileTab from '@/components/admin/ProfileTab';
import LeadsTab from '@/components/admin/LeadsTab';

type AdminTab = 'units' | 'promo' | 'profile' | 'leads';

interface ToastState {
  message: string;
  type: 'success' | 'error';
}

const TAB_META: Record<AdminTab, { title: string; subtitle: string }> = {
  units: {
    title: 'Unit & Harga Motor',
    subtitle: 'Kelola daftar varian, harga OTR, DP, angsuran 36x, dan foto unit.',
  },
  promo: {
    title: 'Promo Utama',
    subtitle: 'Atur judul promo, sub-judul, masa berlaku, dan 3 poin keunggulan di halaman depan.',
  },
  profile: {
    title: 'Profil Sales & Pengaturan',
    subtitle: 'Perbarui identitas sales, nama dealer, nomor WA, email, brosur PDF, jam buka, dan alamat.',
  },
  leads: {
    title: 'Leads Masuk',
    subtitle: 'Pantau calon pembeli dan lakukan follow up 1-klik lewat WhatsApp.',
  },
};

interface AdminDashboardClientProps {
  userEmail: string;
}

export default function AdminDashboardClient({ userEmail }: AdminDashboardClientProps) {
  const router = useRouter();
  const { motorcycles, leads, salesInfo } = useShowroom();

  const [activeTab, setActiveTab] = useState<AdminTab>('units');
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Sinkronisasi sesi lintas tab (jika user logout di tab lain)
  useEffect(() => {
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        router.refresh();
      }
    });
    return () => subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      clearAdminActivity();
      const supabase = createClient();
      await supabase.auth.signOut();
      router.refresh();
    } catch {
      setIsLoggingOut(false);
      showToast('Gagal keluar dari sesi. Silakan coba lagi.', 'error');
    }
  };

  const newLeadsCount = leads.filter((l) => l.status === 'Baru').length;

  const navItems: {
    id: AdminTab;
    label: string;
    mobileLabel: string;
    icon: typeof Bike;
    badge?: number;
    badgeHighlight?: boolean;
  }[] = [
    { id: 'units', label: 'Unit & Harga', mobileLabel: 'Unit', icon: Bike, badge: motorcycles.length },
    { id: 'promo', label: 'Promo', mobileLabel: 'Promo', icon: Tag },
    { id: 'profile', label: 'Profil Sales', mobileLabel: 'Profil', icon: UserCircle },
    {
      id: 'leads',
      label: 'Leads Masuk',
      mobileLabel: 'Leads',
      icon: Users,
      badge: newLeadsCount > 0 ? newLeadsCount : undefined,
      badgeHighlight: true,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 z-30">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-slate-200 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white shadow-md shadow-red-600/20 flex-shrink-0">
            <Bike className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <span className="text-sm font-black uppercase tracking-tight text-slate-900 block truncate">
              {salesInfo.dealerName}
            </span>
            <span className="text-[11px] font-semibold text-red-600 block">
              Admin Sales Panel
            </span>
          </div>
        </div>

        {/* Sales Identity Mini Card */}
        <div className="p-4">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
            {salesInfo.avatarUrl ? (
              <img
                src={salesInfo.avatarUrl}
                alt={salesInfo.salesName}
                className="w-10 h-10 rounded-full object-cover border border-red-200 flex-shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                {salesInfo.initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-900 truncate">
                {salesInfo.salesShortName}
              </p>
              <p className="text-[10px] text-slate-500 truncate">{userEmail || salesInfo.salesName}</p>
            </div>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 px-3 pb-6 space-y-1" aria-label="Menu Admin">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  active
                    ? 'bg-red-50 text-red-700 border border-red-200/80 shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-red-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      item.badgeHighlight
                        ? 'bg-red-600 text-white'
                        : active
                          ? 'bg-red-100 text-red-700'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            {/* Left: Mobile Brand + Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="lg:hidden w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white shadow-sm flex-shrink-0">
                <Bike className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-lg font-black text-slate-900 truncate">
                  {TAB_META[activeTab].title}
                </h1>
                <p className="text-[11px] text-slate-500 hidden sm:block truncate">
                  {TAB_META[activeTab].subtitle}
                </p>
              </div>
            </div>

            {/* Right: Lihat Website + Logout */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <Link
                href="/"
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-bold shadow-xs transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Lihat Website</span>
              </Link>

              <button
                type="button"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 text-slate-700 hover:text-red-600 text-xs font-bold active:scale-95 transition-all disabled:opacity-60"
                aria-label="Logout"
              >
                {isLoggingOut ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <LogOut className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">{isLoggingOut ? 'Keluar...' : 'Logout'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Main Body (Extra bottom padding on mobile for bottom nav bar) */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 pb-28 lg:pb-10">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'units' && <UnitsTab onNotify={showToast} />}
            {activeTab === 'promo' && <PromoTab onNotify={showToast} />}
            {activeTab === 'profile' && <ProfileTab onNotify={showToast} />}
            {activeTab === 'leads' && <LeadsTab onNotify={showToast} />}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Bawah Admin"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] shadow-[0_-6px_20px_rgba(15,23,42,0.06)]"
      >
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative min-h-[54px] flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 transition-all active:scale-95 ${
                  active ? 'bg-red-50 text-red-600' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                  {item.badge !== undefined && item.badgeHighlight && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[9px] font-black flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] leading-none ${active ? 'font-extrabold' : 'font-semibold'}`}>
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:max-w-sm z-50 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 duration-200 ${
            toast.type === 'error' ? 'bg-red-700 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-200 flex-shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
