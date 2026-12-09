'use client';

import React, { useMemo, useState } from 'react';
import { 
  Calculator, 
  ShieldCheck, 
  MessageCircle, 
  FileText 
} from 'lucide-react';
import {
  MOTORCYCLES,
  formatRupiah,
} from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

interface CreditCalculatorSectionProps {
  selectedMotorId?: string;
  onSelectMotorId?: (motorId: string) => void;
  onApplyLeadForm?: (motorName: string, notes: string) => void;
}

/** Tenor acuan resmi pricelist adalah 36x. Tenor lain hanya estimasi. */
const OFFICIAL_TENOR = 36;
const TENOR_OPTIONS = [12, 18, 24, 30, 36];
const DP_STEP = 100000;

/** Batas atas DP: 50% dari OTR, dibulatkan ke kelipatan Rp 100.000. */
function getMaxDp(otr: number, dpMin: number): number {
  const max = Math.round((otr * 0.5) / DP_STEP) * DP_STEP;
  return Math.max(dpMin, max);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export default function CreditCalculatorSection({
  selectedMotorId,
  onSelectMotorId,
  onApplyLeadForm
}: CreditCalculatorSectionProps) {
  const { activeMotorcycles, promo, salesInfo, buildSalesWhatsAppUrl } = useShowroom();
  const unitList = activeMotorcycles.length > 0 ? activeMotorcycles : MOTORCYCLES;

  const [internalMotorId, setInternalMotorId] = useState<string>(
    selectedMotorId || unitList[0].id
  );
  // DP custom hanya berlaku untuk motor yang dipilih saat itu; ganti motor = kembali ke DP minimal.
  const [dpOverride, setDpOverride] = useState<{ motorId: string; amount: number } | null>(null);
  const [tenorMonths, setTenorMonths] = useState<number>(OFFICIAL_TENOR);

  const currentMotorId = selectedMotorId || internalMotorId;
  const handleMotorChange = (newId: string) => {
    setInternalMotorId(newId);
    if (onSelectMotorId) onSelectMotorId(newId);
  };

  const currentMotor = useMemo(() => {
    return unitList.find((m) => m.id === currentMotorId) || unitList[0];
  }, [unitList, currentMotorId]);

  const groupedUnits = useMemo(() => {
    const groups = new Map<string, typeof unitList>();
    for (const m of unitList) {
      const list = groups.get(m.category) ?? [];
      list.push(m);
      groups.set(m.category, list);
    }
    return Array.from(groups.entries());
  }, [unitList]);

  const dpMax = getMaxDp(currentMotor.price, currentMotor.dpMin);

  // Pilihan cepat DP: DP minimal resmi + 10% / 20% / 30% dari OTR (dibulatkan, tidak di bawah DP minimal)
  const dpPresets = useMemo(() => {
    const otr = currentMotor.price;
    const toPreset = (pct: number) =>
      clamp(Math.round((otr * pct) / 100 / DP_STEP) * DP_STEP, currentMotor.dpMin, dpMax);
    return [
      { key: 'min', label: 'DP Minimal', amount: currentMotor.dpMin },
      { key: '10', label: '10%', amount: toPreset(10) },
      { key: '20', label: '20%', amount: toPreset(20) },
      { key: '30', label: '30%', amount: toPreset(30) }
    ];
  }, [currentMotor, dpMax]);

  const calculation = useMemo(() => {
    const otr = Number.isFinite(currentMotor.price) && currentMotor.price > 0 ? currentMotor.price : 0;
    const dpMin = Number.isFinite(currentMotor.dpMin) ? currentMotor.dpMin : 0;
    const official36 = Number.isFinite(currentMotor.installment36) ? currentMotor.installment36 : 0;

    const requestedDp =
      dpOverride && dpOverride.motorId === currentMotor.id && Number.isFinite(dpOverride.amount)
        ? dpOverride.amount
        : dpMin;
    const dpAmount = clamp(requestedDp, dpMin, getMaxDp(otr, dpMin));
    const pokokHutang = Math.max(0, otr - dpAmount);

    const tenor = TENOR_OPTIONS.includes(tenorMonths) ? tenorMonths : OFFICIAL_TENOR;
    const isOfficial = dpAmount === dpMin && tenor === OFFICIAL_TENOR;

    // Bunga flat tahunan tersirat dari pricelist resmi (DP minimal, 36x), dipakai untuk estimasi DP/tenor lain.
    const basePokok = Math.max(0, otr - dpMin);
    const flatAnnualRate =
      basePokok > 0 && official36 > 0
        ? Math.max(0, ((official36 * OFFICIAL_TENOR) / basePokok - 1) / (OFFICIAL_TENOR / 12))
        : 0;

    const estimated = Math.round((pokokHutang * (1 + flatAnnualRate * (tenor / 12))) / tenor / 1000) * 1000;
    const rawMonthly = isOfficial ? official36 : estimated;
    const monthlyInstallment = Number.isFinite(rawMonthly) ? Math.max(0, rawMonthly) : 0;

    const dpPercent = otr > 0 ? ((dpAmount / otr) * 100).toFixed(1).replace('.', ',') : '0';

    return {
      tenor,
      isOfficial,
      dpAmount,
      dpPercent,
      dpFormatted: formatRupiah(dpAmount),
      pokokHutangFormatted: formatRupiah(pokokHutang),
      monthlyInstallment,
      installmentFormatted: formatRupiah(monthlyInstallment),
      totalPembayaranFormatted: formatRupiah(dpAmount + monthlyInstallment * tenor)
    };
  }, [currentMotor, dpOverride, tenorMonths]);

  const simulationLabel = calculation.isOfficial ? 'sesuai pricelist resmi' : 'estimasi';

  const simulationWhatsAppUrl = useMemo(
    () =>
      buildSalesWhatsAppUrl(
        `Halo ${salesInfo.salesShortName}, saya ingin mengajukan kredit dengan rincian berikut:\n` +
        `• Model: ${currentMotor.name}\n` +
        `• Harga OTR: ${currentMotor.priceFormatted}\n` +
        `• DP Bayar: ${calculation.dpFormatted} (${calculation.dpPercent}%)\n` +
        `• Tenor: ${calculation.tenor} Bulan\n` +
        `• Angsuran: ${calculation.installmentFormatted} / bulan (${simulationLabel})\n\n` +
        `Mohon info persyaratan dan proses selanjutnya. Terima kasih.`
      ),
    [buildSalesWhatsAppUrl, salesInfo.salesShortName, currentMotor, calculation, simulationLabel]
  );

  const handleDirectForm = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onApplyLeadForm) {
      onApplyLeadForm(
        currentMotor.name,
        `Pengajuan Kredit: DP ${calculation.dpFormatted} (${calculation.dpPercent}%), Tenor ${calculation.tenor} Bulan, Angsuran ${calculation.installmentFormatted} (${simulationLabel})`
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
            Pilih tipe motor: DP minimal dan angsuran 36x otomatis mengikuti pricelist resmi. Ubah DP atau tenor untuk melihat estimasi lainnya.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Controls Column (Left) */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900/90 border border-slate-200 dark:border-neutral-800 rounded-3xl p-4 sm:p-8 backdrop-blur-md shadow-sm dark:shadow-xl space-y-5 sm:space-y-6">
            
            {/* 1. Pilih Model Motor */}
            <div>
              <label htmlFor="calc-motor" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-2">
                1. Pilih Tipe Motor Honda:
              </label>
              <select
                id="calc-motor"
                value={currentMotor.id}
                onChange={(e) => handleMotorChange(e.target.value)}
                className="w-full min-h-[48px] bg-slate-50 dark:bg-neutral-950 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-semibold text-sm outline-none transition-colors"
              >
                {groupedUnits.map(([categoryName, variants]) => (
                  <optgroup key={categoryName} label={categoryName}>
                    {variants.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} - {m.priceFormatted}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-1.5">
                Harga OTR: <span className="font-bold text-slate-800 dark:text-neutral-200">{currentMotor.priceFormatted}</span>
                {' · '}DP minimal: <span className="font-bold text-amber-600 dark:text-amber-400">{currentMotor.dpFormatted}</span>
              </p>
            </div>

            {/* 2. Pilihan Uang Muka (DP) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label htmlFor="calc-dp" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300">
                  2. DP Bayar:
                </label>
                <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400 text-right">
                  {calculation.dpFormatted} ({calculation.dpPercent}%)
                </span>
              </div>

              {/* DP Preset Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                {dpPresets.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    aria-pressed={calculation.dpAmount === preset.amount}
                    onClick={() => setDpOverride({ motorId: currentMotor.id, amount: preset.amount })}
                    className={`min-h-[48px] py-2 px-2 rounded-xl text-xs font-bold active:scale-95 transition-all leading-tight ${
                      calculation.dpAmount === preset.amount
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-slate-50 dark:bg-neutral-950 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800'
                    }`}
                  >
                    <span className="block">{preset.label}</span>
                    <span className="block text-[10px] font-semibold opacity-80">{formatRupiah(preset.amount)}</span>
                  </button>
                ))}
              </div>

              <input
                id="calc-dp"
                type="range"
                min={currentMotor.dpMin}
                max={dpMax}
                step={DP_STEP}
                value={calculation.dpAmount}
                onChange={(e) =>
                  setDpOverride({ motorId: currentMotor.id, amount: Number(e.target.value) })
                }
                className="w-full accent-red-600 h-3 bg-slate-200 dark:bg-neutral-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between gap-2 text-[11px] text-slate-500 dark:text-neutral-500 mt-1">
                <span>Minimal {formatRupiah(currentMotor.dpMin)}</span>
                <span>Maks. {formatRupiah(dpMax)}</span>
              </div>
            </div>

            {/* 3. Pilihan Tenor Angsuran */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300">
                  3. Jangka Waktu (Tenor):
                </label>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {calculation.tenor} Bulan
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {TENOR_OPTIONS.map((tenor) => (
                  <button
                    key={tenor}
                    type="button"
                    aria-pressed={calculation.tenor === tenor}
                    onClick={() => setTenorMonths(tenor)}
                    className={`min-h-[44px] py-2 px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap text-center active:scale-95 transition-all ${
                      calculation.tenor === tenor
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-slate-50 dark:bg-neutral-950 text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800'
                    }`}
                  >
                    {tenor}x
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-1.5">
                Tenor 36x dengan DP minimal adalah acuan resmi pricelist.
              </p>
            </div>

            {/* Leasing Partners Disclaimer */}
            <div className="p-3 bg-slate-50 dark:bg-neutral-950/70 rounded-xl border border-slate-200 dark:border-neutral-800/80 flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-neutral-400">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                Konsultasi angsuran langsung dengan sales
              </span>
              <span className="text-slate-400 dark:text-neutral-500 text-[11px] whitespace-nowrap">Via WhatsApp</span>
            </div>

          </div>

          {/* Results Summary Card (Right) */}
          <div className="lg:col-span-5 bg-white dark:bg-gradient-to-b dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950 border border-red-200 dark:border-red-900/40 rounded-3xl p-5 sm:p-8 shadow-md dark:shadow-2xl relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                Ringkasan Kredit
              </span>
              <span
                className={`px-3 py-1 border text-xs font-bold rounded-full whitespace-nowrap ${
                  calculation.isOfficial
                    ? 'bg-emerald-100 dark:bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30'
                    : 'bg-red-100 dark:bg-red-600/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/30'
                }`}
              >
                {calculation.isOfficial ? 'Sesuai Pricelist' : 'Estimasi'}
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
                {calculation.isOfficial ? 'Angsuran Bulanan (Pricelist):' : 'Estimasi Angsuran Bulanan:'}
              </span>
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-500 dark:from-red-500 dark:to-amber-400 mt-1">
                {calculation.installmentFormatted}
              </div>
              <span className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
                Selama {calculation.tenor} Bulan
              </span>
            </div>

            {/* Financial Details Table */}
            <div className="space-y-2.5 p-3.5 bg-slate-50 dark:bg-neutral-950/80 rounded-2xl border border-slate-200 dark:border-neutral-800 text-xs">
              <div className="flex justify-between items-center gap-2 text-slate-700 dark:text-neutral-300">
                <span>DP Bayar ({calculation.dpPercent}%):</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{calculation.dpFormatted}</span>
              </div>
              <div className="flex justify-between items-center gap-2 text-slate-700 dark:text-neutral-300">
                <span>Sisa Pembiayaan (OTR - DP):</span>
                <span className="font-bold text-slate-900 dark:text-white">{calculation.pokokHutangFormatted}</span>
              </div>
              <div className="flex justify-between items-center gap-2 text-slate-700 dark:text-neutral-300 border-t border-slate-200 dark:border-neutral-800 pt-2">
                <span>Total DP + {calculation.tenor}x Angsuran:</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">{calculation.totalPembayaranFormatted}</span>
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
              *DP minimal dengan tenor 36x sesuai pricelist {promo.title}. DP atau tenor lain adalah estimasi dan dapat berbeda dengan perhitungan resmi leasing.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
