'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Check, 
  Cog, 
  Zap, 
  ShieldCheck, 
  MessageCircle, 
  Palette,
  Calendar,
  CreditCard
} from 'lucide-react';
import { Motorcycle } from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

interface MotorDetailModalProps {
  motor: Motorcycle | null;
  onClose: () => void;
  onSelectCredit: (motor: Motorcycle) => void;
  onSelectTestDrive: (motor: Motorcycle) => void;
}

export default function MotorDetailModal({
  motor,
  onClose,
  onSelectCredit,
  onSelectTestDrive
}: MotorDetailModalProps) {
  const { salesInfo, promo, buildSalesWhatsAppUrl } = useShowroom();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (motor) {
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
  }, [motor]);

  if (!motor) return null;

  const colors = motor.spec.colors ?? [];
  const selectedColor = colors[selectedColorIdx] || colors[0];

  const whatsAppUrl = buildSalesWhatsAppUrl(
    `Halo ${salesInfo.salesShortName}, saya ingin tanya ketersediaan unit dan ${promo.title} untuk:\n` +
    `Model: ${motor.name}\n` +
    (selectedColor ? `Warna Pilihan: ${selectedColor.name}\n` : '') +
    `Harga OTR: ${motor.priceFormatted}\n` +
    `DP Bayar: ${motor.dpFormatted} | Angsuran 36x: ${motor.installmentFormatted}\n` +
    `Mohon infonya ya.`
  );

  const handleCloseAndCredit = () => {
    document.body.style.overflow = '';
    document.body.style.touchAction = '';
    onClose();
    setTimeout(() => {
      onSelectCredit(motor);
    }, 120);
  };

  const handleCloseAndTestDrive = () => {
    document.body.style.overflow = '';
    document.body.style.touchAction = '';
    onClose();
    setTimeout(() => {
      onSelectTestDrive(motor);
    }, 120);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-700/80 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] sm:max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-neutral-800 bg-neutral-950/80 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-xs font-bold uppercase px-2.5 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">
                {motor.category}
              </span>
              {promo.title && (
                <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 max-w-[200px] truncate">
                  {promo.title}
                </span>
              )}
            </div>
            <h3 className="text-lg sm:text-2xl font-black text-white mt-1 leading-tight">
              {motor.name}
            </h3>
            <p className="text-xs text-neutral-400 hidden sm:block">
              {motor.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center active:scale-90 transition-transform"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Main Visual & Key Financials */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-7">
              <div className="relative aspect-[16/10] sm:h-64 w-full rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
                <img
                  src={motor.image}
                  alt={motor.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs pointer-events-none">
                  {selectedColor ? (
                    <span className="font-medium text-neutral-300 bg-neutral-900/90 px-3 py-1 rounded-lg border border-neutral-700">
                      Warna: {selectedColor.name}
                    </span>
                  ) : (
                    <span className="font-medium text-neutral-300 bg-neutral-900/90 px-3 py-1 rounded-lg border border-neutral-700">
                      Varian: {motor.variant}
                    </span>
                  )}
                  <span className="text-amber-400 font-semibold flex items-center gap-1 bg-neutral-900/90 px-2 py-1 rounded-lg">
                    <ShieldCheck className="w-4 h-4" /> Garansi Resmi
                  </span>
                </div>
              </div>

              {/* Color Options Swatches (opsional jika tersedia) */}
              {colors.length > 0 && (
                <div className="mt-3">
                  <span className="text-xs font-semibold text-neutral-400 flex items-center gap-1.5 mb-2">
                    <Palette className="w-3.5 h-3.5 text-red-500" />
                    Pilihan Warna Resmi:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color, idx) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColorIdx(idx)}
                        className={`min-h-[38px] flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border active:scale-95 transition-all ${
                          selectedColorIdx === idx 
                            ? 'border-red-500 bg-neutral-800 text-white shadow-md' 
                            : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <span 
                          className="w-3.5 h-3.5 rounded-full border border-neutral-600 flex-shrink-0" 
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pricing & Estimation Card */}
            <div className="md:col-span-5 bg-neutral-950 p-4 sm:p-5 rounded-2xl border border-neutral-800 space-y-3.5">
              <div>
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                  Harga OTR Blitar & Jatim
                </span>
                <div className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                  {motor.priceFormatted}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-neutral-800">
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 block font-medium">DP Bayar</span>
                  <span className="text-xs sm:text-sm font-bold text-amber-400">{motor.dpFormatted}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
                  <span className="text-[10px] text-neutral-400 block font-medium">Angsuran 36x</span>
                  <span className="text-xs sm:text-sm font-bold text-red-400">{motor.installmentFormatted}</span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed">
                {motor.description}
              </p>

              {/* Action Buttons in Modal - Optimized for Android */}
              <div className="space-y-2 pt-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 active:scale-95 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Tanya {salesInfo.salesShortName} via WhatsApp</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCloseAndCredit}
                    className="min-h-[44px] flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Hitung Kredit</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseAndTestDrive}
                    className="min-h-[44px] flex items-center justify-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 active:scale-95 text-neutral-200 font-bold py-2.5 px-3 rounded-xl text-xs transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Booking Test</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications Grid */}
          <div className="pt-3 border-t border-neutral-800">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Cog className="w-4 h-4 text-red-500" />
              Spesifikasi Mesin & Teknis
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 text-xs">
              <div className="p-3 bg-neutral-950/80 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 block">Tipe Mesin</span>
                <span className="font-semibold text-white">{motor.spec.engineType}</span>
              </div>
              <div className="p-3 bg-neutral-950/80 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 block">Kapasitas Mesin</span>
                <span className="font-semibold text-white">{motor.spec.displacement}</span>
              </div>
              <div className="p-3 bg-neutral-950/80 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 block">Daya Maksimum</span>
                <span className="font-semibold text-white">{motor.spec.power}</span>
              </div>
              <div className="p-3 bg-neutral-950/80 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 block">Torsi Maksimum</span>
                <span className="font-semibold text-white">{motor.spec.torque}</span>
              </div>
              <div className="p-3 bg-neutral-950/80 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 block">Transmisi</span>
                <span className="font-semibold text-white">{motor.spec.transmission}</span>
              </div>
              <div className="p-3 bg-neutral-950/80 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 block">Bahan Bakar & Tangki</span>
                <span className="font-semibold text-white">{motor.spec.fuelSystem} ({motor.spec.fuelCapacity})</span>
              </div>
            </div>
          </div>

          {/* Key Features List */}
          <div className="pt-2 border-t border-neutral-800">
            <h4 className="text-sm font-bold text-white mb-2.5 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              Fitur Unggulan
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {motor.spec.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-neutral-950 border border-neutral-800/80">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-200">{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Modal */}
        <div className="p-3.5 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400 flex-shrink-0">
          <span>{salesInfo.dealerName}</span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 bg-neutral-800 hover:bg-neutral-700 active:scale-95 text-white rounded-xl font-bold transition-transform"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
