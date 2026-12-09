'use client';

import React, { useState, useEffect } from 'react';
import { 
  Bike, 
  MessageCircle, 
  Menu, 
  X, 
  PhoneCall, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Percent, 
  Calculator, 
  Grid3X3, 
  ListOrdered, 
  ChevronRight,
  Users,
  Sun,
  Moon
} from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/context/ThemeContext';
import { useShowroom } from '@/context/ShowroomContext';

interface NavbarProps {
  onOpenMultiUser?: () => void;
}

export default function Navbar({ onOpenMultiUser }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { salesInfo, promo } = useShowroom();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Kunci scroll body saat mobile drawer terbuka
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileDrawerOpen]);

  const navLinks = [
    { name: 'Beranda', href: '#beranda', icon: Bike, desc: 'Promo & Highlight Utama' },
    { name: 'Katalog Motor', href: '#katalog', icon: Grid3X3, desc: 'Stylo 160, BeAT, PCX, Vario & Scoopy' },
    { name: 'Promo & Diskon', href: '#promo', icon: Percent, desc: promo.title },
    { name: 'Pricelist', href: '#pricelist', icon: ListOrdered, desc: 'Harga Resmi OTR Jawa Timur' },
    { name: 'Simulasi Kredit', href: '#simulasi-kredit', icon: Calculator, desc: 'Hitung Angsuran Transparan' },
    { name: 'Kontak & Pesan', href: '#kontak', icon: PhoneCall, desc: 'Pemesanan & Test Drive' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileDrawerOpen(false);
    
    document.body.style.overflow = '';
    document.body.style.touchAction = '';

    setTimeout(() => {
      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  return (
    <>
      {/* Top Banner Bar - Desktop Only */}
      <div className="bg-slate-100 dark:bg-neutral-950 text-slate-600 dark:text-neutral-300 text-xs py-2 px-4 border-b border-slate-200 dark:border-neutral-800/80 hidden md:block transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-neutral-400">
              <MapPin className="w-3.5 h-3.5 text-red-500" />
              Blitar, Jawa Timur
            </span>
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-red-500" />
              Buka {salesInfo.operationalHours}
            </span>
            <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              Dealer Resmi 3S (Sales, Service, Spareparts)
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="text-slate-500 dark:text-neutral-400">{salesInfo.salesRole}: {salesInfo.salesName}</span>
            <a 
              href={salesInfo.phoneHref} 
              className="text-slate-900 dark:text-white hover:text-red-500 transition-colors flex items-center gap-1 font-bold"
            >
              <PhoneCall className="w-3 h-3 text-red-500" />
              {salesInfo.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md shadow-xl border-b border-slate-200/80 dark:border-neutral-800/80 py-2.5 sm:py-3' 
            : 'bg-white/90 dark:bg-neutral-950/90 backdrop-blur-sm border-b border-slate-200/50 dark:border-neutral-800/40 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <a 
            href="#beranda" 
            onClick={(e) => handleNavClick(e, '#beranda')}
            className="flex items-center gap-2 sm:gap-3 group select-none py-1 min-w-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform flex-shrink-0">
              <Bike className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-sm sm:text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase whitespace-nowrap truncate max-w-[165px] sm:max-w-[260px]">
                  {salesInfo.dealerName}
                </span>
                <span className="px-1.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase bg-red-600 text-white rounded tracking-wider flex-shrink-0">
                  HONDA
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-neutral-400 font-medium truncate">
                Dealer Resmi Blitar Raya
              </p>
            </div>
          </a>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-slate-100 dark:bg-neutral-900/70 p-1 xl:p-1.5 rounded-full border border-slate-200 dark:border-neutral-800">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-2.5 xl:px-3.5 py-1.5 xl:py-2 text-[11px] xl:text-xs font-bold whitespace-nowrap text-slate-700 dark:text-neutral-300 hover:text-red-600 dark:hover:text-white hover:bg-white dark:hover:bg-neutral-800 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls: ThemeToggle + WhatsApp */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Theme Toggle (Light / Dark) */}
            <ThemeToggle />

            {/* Chat WhatsApp CTA */}
            <a
              href={salesInfo.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-950/20 hover:scale-105 active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-white" />
              <span>Chat WhatsApp</span>
            </a>
          </div>

          {/* Mobile Right Controls: ThemeToggle + Fast WA + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            <a
              href={salesInfo.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-2.5 rounded-xl bg-emerald-600/15 dark:bg-emerald-600/20 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-1 active:scale-95 transition-transform"
              aria-label="Chat WhatsApp Sales"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Hamburger Button (3 lines) */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="min-w-[42px] min-h-[42px] rounded-xl bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 hover:border-slate-300 dark:hover:border-neutral-700 active:scale-90 transition-all flex items-center justify-center focus:outline-none"
              aria-label="Buka Menu Navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Navigation Drawer / Slide-Over Sidebar */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          {/* Backdrop Blur Overlay */}
          <div 
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
          />

          {/* Drawer Panel (Slide from Right) */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-white dark:bg-neutral-950 border-l border-slate-200 dark:border-neutral-800 shadow-2xl flex flex-col justify-between overflow-y-auto z-10 animate-in slide-in-from-right duration-300">
            
            {/* Drawer Header */}
            <div>
              <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-neutral-800/80 flex items-center justify-between bg-slate-50 dark:bg-neutral-900/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold shadow-md">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight block truncate">
                      {salesInfo.dealerName}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">
                      Menu Navigasi Dealer
                    </span>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="min-w-[42px] min-h-[42px] rounded-xl bg-slate-200 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:text-black dark:hover:text-white active:scale-90 transition-all flex items-center justify-center"
                  aria-label="Tutup Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theme Toggle Strip inside Drawer */}
              <div className="p-3 mx-4 mt-3 rounded-2xl bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 flex items-center gap-2">
                  {theme === 'dark' ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                  Tema: {theme === 'dark' ? 'Mode Gelap (Dark)' : 'Mode Terang (Light)'}
                </span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-xs font-bold shadow-sm"
                >
                  Ganti
                </button>
              </div>

              {/* Multi-User Portal Button inside Drawer — hidden for demo */}
              <div className="hidden px-4 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    if (onOpenMultiUser) onOpenMultiUser();
                  }}
                  className="w-full p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-xs font-bold flex items-center justify-between active:scale-95 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-red-500" />
                    Preview Portal Multi-User (RBAC)
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Sales Counter Badge inside Drawer */}
              <div className="p-3.5 mx-4 mt-3 rounded-2xl bg-gradient-to-r from-red-50 to-slate-100 dark:from-red-950/60 dark:to-neutral-900 border border-red-100 dark:border-red-900/40">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    {salesInfo.avatarUrl ? (
                      <img
                        src={salesInfo.avatarUrl}
                        alt={salesInfo.salesName}
                        className="w-10 h-10 rounded-full object-cover shadow-md border border-red-500/40"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                        {salesInfo.initials}
                      </div>
                    )}
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-neutral-950" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block">
                      {salesInfo.salesRole} Online
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">
                      {salesInfo.salesName}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">
                      {salesInfo.phoneDisplay}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="p-4 space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-neutral-900 active:bg-slate-200 dark:active:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:text-red-600 dark:hover:text-red-400 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-neutral-900 group-hover:bg-red-50 dark:group-hover:bg-red-600/20 text-slate-600 dark:text-neutral-400 group-hover:text-red-600 dark:group-hover:text-red-400 flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 block">
                            {link.name}
                          </span>
                          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">
                            {link.desc}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 dark:text-neutral-600 group-hover:text-slate-600 dark:group-hover:text-neutral-300 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-4 border-t border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900/40 space-y-3 pb-8">
              <a
                href={salesInfo.defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg text-sm active:scale-95 transition-transform"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat Sales via WhatsApp</span>
              </a>

              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-neutral-400 pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-red-500" />
                  {salesInfo.operationalHours}
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  Dealer Resmi Honda
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
