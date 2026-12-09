'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useShowroom } from '@/context/ShowroomContext';

export default function FloatingWhatsApp() {
  const { salesInfo } = useShowroom();
  return (
    <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2 group">
      {/* Hover Tooltip (hanya muncul saat hover agar tidak menutupi tombol Hero) */}
      <div className="hidden group-hover:flex items-center gap-2 bg-neutral-900 border border-neutral-700 text-white text-xs px-3.5 py-2 rounded-2xl shadow-2xl transition-all">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>Chat {salesInfo.salesShortName} ({salesInfo.salesName})</span>
      </div>

      {/* Floating Action WhatsApp Button */}
      <a
        href={salesInfo.defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-950/60 hover:scale-110 active:scale-95 transition-all"
        aria-label="Hubungi WhatsApp Sales Resmi Honda Blitar"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
