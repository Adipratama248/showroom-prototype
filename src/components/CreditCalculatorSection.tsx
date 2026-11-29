'use client';

import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  ShieldCheck, 
  MessageCircle, 
  FileText 
} from 'lucide-react';
import { MOTORCYCLES } from '@/data/motorcycles';

interface CreditCalculatorSectionProps {
  selectedMotorId?: string;
  onSelectMotorId?: (motorId: string) => void;
  onApplyLeadForm?: (motorName: string, notes: string) => void;
}

export default function CreditCalculatorSection({
  selectedMotorId,
  onSelectMotorId,
  onApplyLeadForm
}: CreditCalculatorSectionProps) {
  const [internalMotorId, setInternalMotorId] = useState<string>(
    selectedMotorId || MOTORCYCLES[0].id
  );
  const [dpPercentage, setDpPercentage] = useState<number>(15);
  const [tenorMonths, setTenorMonths] = useState<number>(35);

  const currentMotorId = selectedMotorId || internalMotorId;
  const handleMotorChange = (newId: string) => {
    setInternalMotorId(newId);
    if (onSelectMotorId) onSelectMotorId(newId);
  };

  const currentMotor = useMemo(() => {
    return MOTORCYCLES.find((m) => m.id === currentMotorId) || MOTORCYCLES[0];
  }, [currentMotorId]);

  const calculation = useMemo(() => {
    const rawOtr = currentMotor?.price;
    const otr = typeof rawOtr === 'number' && !isNaN(rawOtr) && rawOtr > 0 ? rawOtr : 20000000;
    
    const validDpPercentage = typeof dpPercentage === 'number' && !isNaN(dpPercentage) && dpPercentage > 0
      ? Math.min(Math.max(dpPercentage, 5), 80)
      : 15;
    
    const dpAmount = Math.round((otr * validDpPercentage) / 100);
    const pokokHutang = Math.max(0, otr - dpAmount);

    const validTenor = typeof tenorMonths === 'number' && !isNaN(tenorMonths) && tenorMonths > 0
      ? tenorMonths
      : 35;

    let annualRate = 0.22;
    if (validTenor <= 11) annualRate = 0.18;
    else if (validTenor <= 23) annualRate = 0.20;

    const totalInterest = pokokHutang * (annualRate * (validTenor / 12));
    const totalHutang = pokokHutang + totalInterest;
    const monthlyInstallment = Math.round(totalHutang / validTenor);

    const formatRp = (val: number) => {
      if (typeof val !== 'number' || isNaN(val) || !isFinite(val)) {
        return 'Rp 0';
      }
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }).format(val);
    };

    return {
      dpAmount,
      dpFormatted: formatRp(dpAmount),
      monthlyInstallment,
      installmentFormatted: formatRp(monthlyInstallment),
      totalPembayaran: formatRp(dpAmount + totalHutang),
      pokokHutangFormatted: formatRp(pokokHutang)
    };
  }, [currentMotor, dpPercentage, tenorMonths]);

  const simulationWhatsAppUrl = useMemo(() => {
    const text = encodeURIComponent(
      `Halo Mas Dimas (Honda Blitar), saya ingin mengajukan kredit dengan rincian berikut:\n` +
      `• Model: ${currentMotor.name}\n` +
      `• Harga OTR: ${currentMotor.priceFormatted}\n` +
      `• Uang Muka (DP): ${calculation.dpFormatted} (${dpPercentage}%)\n` +
      `• Tenor: ${tenorMonths} Bulan\n` +
      `• Estimasi Cicilan: ${calculation.installmentFormatted} / bulan\n\n` +
      `Apakah persyaratan KTP & KK bisa dijemput ke rumah saya? Terima kasih.`
    );
    return `https://wa.me/6281234567890?text=${text}`;
  }, [currentMotor, calculation, dpPercentage, tenorMonths]);

  const handleDirectForm = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onApplyLeadForm) {
      onApplyLeadForm(
        currentMotor.name,
        `Pengajuan Kredit: DP ${calculation.dpFormatted} (${dpPercentage}%), Tenor ${tenorMonths} Bulan, Angsuran ${calculation.installmentFormatted}`
      );
    }
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="simulasi-kredit" className="py-14 sm:py-20 bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-700/60 text-red-600 dark:text-red-400 text-xs font-semibold mb-2 sm:mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator Finansial Transparan</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Simulasi Kredit Motor Honda
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-base mt-2">
            Hitung perkiraan angsuran bulanan sesuai kemampuan Anda dengan pilihan DP fleksibel dan tenor hingga 35 bulan.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Controls Column (Left) */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900/90 border border-slate-200 dark:border-neutral-800 rounded-3xl p-4 sm:p-8 backdrop-blur-md shadow-sm dark:shadow-xl space-y-5 sm:space-y-6">
            
            {/* 1. Pilih Model Motor */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-2">
                1. Pilih Tipe Motor Honda:
              </label>
              <select
                value={currentMotorId}
                onChange={(e) => handleMotorChange(e.target.value)}
                className="w-full min-h-[48px] bg-slate-50 dark:bg-neutral-950 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-semibold text-sm outline-none transition-colors"
              >
                {MOTORCYCLES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} - {m.priceFormatted}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Pilihan Uang Muka (DP) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300">
                  2. Uang Muka (DP):
                </label>
                <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  {dpPercentage}% ({calculation.dpFormatted})
                </span>
              </div>

              {/* DP Preset Pills */}
              <div className="grid grid-cols-4 gap-2 mb-3">
                {[10, 15, 20, 30].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDpPercentage(pct)}
                    className={`min-h-[44px] py-2 px-2 rounded-xl text-xs font-bold active:scale-95 transition-all ${
                      dpPercentage === pct
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-slate-50 dark:bg-neutral-950 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800'
                    }`}
                  >
                    {pct}% DP
                  </button>
                ))}
              </div>

              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={dpPercentage}
                onChange={(e) => setDpPercentage(Number(e.target.value))}
                className="w-full accent-red-600 h-3 bg-slate-200 dark:bg-neutral-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 dark:text-neutral-500 mt-1">
                <span>Minimal 10% (DP Murah)</span>
                <span>Maksimal 50%</span>
              </div>
            </div>

            {/* 3. Pilihan Tenor Angsuran */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300">
                  3. Jangka Waktu (Tenor):
                </label>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {tenorMonths} Bulan
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {[11, 17, 23, 29, 35].map((tenor) => (
                  <button
                    key={tenor}
                    type="button"
                    onClick={() => setTenorMonths(tenor)}
                    className={`min-h-[44px] py-2 px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap text-center active:scale-95 transition-all ${
                      tenorMonths === tenor
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-slate-50 dark:bg-neutral-950 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800'
                    }`}
                  >
                    {tenor} Bln
                  </button>
                ))}
              </div>
            </div>

            {/* Leasing Partners Disclaimer */}
            <div className="p-3 bg-slate-50 dark:bg-neutral-950/70 rounded-xl border border-slate-200 dark:border-neutral-800/80 flex items-center justify-between text-xs text-slate-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                Mitra Resmi: FIFGROUP, Adira, OTO
              </span>
              <span className="text-slate-400 dark:text-neutral-500 text-[11px]">Terdaftar OJK</span>
            </div>

          </div>

          {/* Results Summary Card (Right) */}
          <div className="lg:col-span-5 bg-white dark:bg-gradient-to-b dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950 border border-red-200 dark:border-red-900/40 rounded-3xl p-5 sm:p-8 shadow-md dark:shadow-2xl relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                Ringkasan Kredit
              </span>
              <span className="px-3 py-1 bg-red-100 dark:bg-red-600/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/30 text-xs font-bold rounded-full whitespace-nowrap">
                Estimasi Instan
              </span>
            </div>

            {/* Selected Bike Mini Preview */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-slate-200 dark:border-neutral-800">
              <img
                src={currentMotor.image}
                alt={currentMotor.name}
                className="w-16 h-14 sm:w-20 sm:h-16 object-cover rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-100 dark:bg-neutral-950 flex-shrink-0"
              />
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-tight">
                  {currentMotor.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
                  OTR: <span className="text-slate-800 dark:text-neutral-200 font-semibold">{currentMotor.priceFormatted}</span>
                </p>
              </div>
            </div>

            {/* Monthly Installment Highlight */}
            <div className="py-5 text-center">
              <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-neutral-400 font-bold">
                Estimasi Angsuran Bulanan:
              </span>
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-500 dark:from-red-500 dark:to-amber-400 mt-1">
                {calculation.installmentFormatted}
              </div>
              <span className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
                Selama {tenorMonths} Bulan
              </span>
            </div>

            {/* Financial Details Table */}
            <div className="space-y-2.5 p-3.5 bg-slate-50 dark:bg-neutral-950/80 rounded-2xl border border-slate-200 dark:border-neutral-800 text-xs">
              <div className="flex justify-between items-center text-slate-700 dark:text-neutral-300">
                <span>Uang Muka (DP {dpPercentage}%):</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{calculation.dpFormatted}</span>
              </div>
              <div className="flex justify-between items-center text-slate-700 dark:text-neutral-300">
                <span>Pokok Pembiayaan:</span>
                <span className="font-bold text-slate-900 dark:text-white">{calculation.pokokHutangFormatted}</span>
              </div>
              <div className="flex justify-between items-center text-slate-700 dark:text-neutral-300">
                <span>Potongan Tenor Spesial:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">Gratis s/d 2 Bulan*</span>
              </div>
              <div className="flex justify-between items-center text-slate-700 dark:text-neutral-300 border-t border-slate-200 dark:border-neutral-800 pt-2">
                <span>Bonus Pembelian Kredit:</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Helm + Jaket + Oli 1 Thn</span>
              </div>
            </div>

            {/* CTAs for Simulation */}
            <div className="mt-5 space-y-2.5">
              <a
                href={simulationWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 active:scale-95 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-950/20 transition-transform"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Ajukan Simulasi Ini via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleDirectForm}
                className="min-h-[44px] w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 active:scale-95 text-slate-800 dark:text-neutral-200 font-bold py-3 px-4 rounded-xl text-xs transition-colors border border-slate-200 dark:border-neutral-700"
              >
                <FileText className="w-4 h-4 text-red-500" />
                <span>Isi Form Pengajuan di Bawah</span>
              </button>
            </div>

            <p className="text-[10px] text-slate-400 dark:text-neutral-500 text-center mt-3">
              *Estimasi awal. Perhitungan riil dapat lebih murah dengan subsidi DP dealer resmi.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
