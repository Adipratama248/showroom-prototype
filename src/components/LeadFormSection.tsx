'use client';

import React, { useState, useMemo } from 'react';
import { 
  Send, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  FileCheck, 
  Zap, 
  FileText,
  Loader2
} from 'lucide-react';
import { MOTORCYCLES } from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';
import {
  LEAD_NAME_MAX,
  LEAD_NOTES_MAX,
  getLeadCooldownRemainingSeconds,
  recordLeadSubmission,
  validateLeadInput,
} from '@/lib/leadValidation';

interface LeadFormSectionProps {
  selectedMotor?: string;
  onMotorChange?: (motor: string) => void;
  message?: string;
  onMessageChange?: (message: string) => void;
}

export default function LeadFormSection({
  selectedMotor: controlledMotor,
  onMotorChange,
  message: controlledMessage,
  onMessageChange
}: LeadFormSectionProps) {
  const { activeMotorcycles, promo, salesInfo, buildSalesWhatsAppUrl, addLead } = useShowroom();
  const unitList = activeMotorcycles.length > 0 ? activeMotorcycles : MOTORCYCLES;

  const [formMode, setFormMode] = useState<'quick-wa' | 'form-full'>('quick-wa');

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [companyFax, setCompanyFax] = useState('');
  const [internalMotor, setInternalMotor] = useState(unitList[0].name);
  const [paymentType, setPaymentType] = useState<'Kredit' | 'Cash'>('Kredit');
  const [domicile, setDomicile] = useState('Kota Blitar');
  const [internalMessage, setInternalMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isQuickSending, setIsQuickSending] = useState(false);

  const selectedMotor = controlledMotor || internalMotor;
  const setSelectedMotor = (val: string) => {
    setInternalMotor(val);
    if (onMotorChange) onMotorChange(val);
  };

  const message = controlledMessage !== undefined ? controlledMessage : internalMessage;
  const setMessage = (val: string) => {
    setInternalMessage(val);
    if (onMessageChange) onMessageChange(val);
  };

  const instantWhatsAppUrl = useMemo(() => {
    const greetingName = fullName.trim() ? `Nama saya *${fullName.trim()}*` : `Saya calon pembeli dari *${domicile}*`;
    return buildSalesWhatsAppUrl(
      `*ORDER PEMESANAN MOTOR HONDA*\n\n` +
      `Halo ${salesInfo.salesShortName} (${salesInfo.salesName} - ${salesInfo.dealerName}),\n` +
      `${greetingName}, berminat memesan sepeda motor:\n\n` +
      `🏍️ *Model:* ${selectedMotor}\n` +
      `💳 *Metode Pembelian:* ${paymentType}\n` +
      `📍 *Wilayah Domisili:* ${domicile}\n` +
      (phoneNumber.trim() ? `📱 *No. HP:* ${phoneNumber.trim()}\n` : '') +
      (message.trim() ? `📝 *Catatan:* ${message.trim()}\n\n` : `\n`) +
      `Mohon dibantu info ${promo.title} & ketersediaan unitnya ya ${salesInfo.salesShortName}. Terima kasih!`
    );
  }, [buildSalesWhatsAppUrl, salesInfo.salesShortName, salesInfo.salesName, salesInfo.dealerName, promo.title, fullName, phoneNumber, domicile, selectedMotor, paymentType, message]);

  const handleQuickWhatsApp = async () => {
    // Proteksi honeypot anti-spam: jika terisi bot, hentikan tanpa insert ke Supabase
    if (companyFax.trim() !== '') {
      return;
    }

    setFormError('');

    const hasLeadDetails = fullName.trim() !== '' || phoneNumber.trim() !== '';

    // Jika pengunjung tidak mengisi nama & nomor HP di mode Quick WA, langsung buka WhatsApp tanpa menyimpan data kosong ke tabel leads
    if (!hasLeadDetails) {
      window.open(instantWhatsAppUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const cooldownSeconds = getLeadCooldownRemainingSeconds();
    if (cooldownSeconds > 0) {
      setFormError(
        `Anda baru saja mengirim permintaan. Mohon tunggu ${cooldownSeconds} detik sebelum mengirim lagi.`
      );
      return;
    }

    const quickNotes = message.trim() || 'Order instan via tombol 1-Klik WhatsApp.';
    const validation = validateLeadInput({
      customerName: fullName,
      phone: phoneNumber,
      notes: quickNotes,
    });

    if (!validation.valid) {
      setFormError(validation.error || 'Mohon lengkapi nama dan nomor WhatsApp yang valid.');
      return;
    }

    setIsQuickSending(true);
    try {
      await addLead({
        customerName: fullName,
        phone: phoneNumber,
        motorName: selectedMotor,
        paymentType,
        domicile,
        notes: quickNotes,
      });
      recordLeadSubmission();
    } catch {
      // Tetap buka tautan WhatsApp agar calon pembeli tidak terhambat bila jaringan lambat
    } finally {
      setIsQuickSending(false);
      window.open(instantWhatsAppUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmitFull = async (e: React.FormEvent) => {
    e.preventDefault();

    // Proteksi honeypot anti-spam: jika terisi bot, hentikan tanpa insert ke Supabase
    if (companyFax.trim() !== '') {
      return;
    }

    const cooldownSeconds = getLeadCooldownRemainingSeconds();
    if (cooldownSeconds > 0) {
      setFormError(
        `Anda baru saja mengirim formulir. Mohon tunggu ${cooldownSeconds} detik sebelum mengirim lagi.`
      );
      return;
    }

    const validation = validateLeadInput({
      customerName: fullName,
      phone: phoneNumber,
      notes: message,
    });

    if (!validation.valid) {
      setFormError(validation.error || 'Mohon periksa kembali data formulir Anda.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    try {
      await addLead({
        customerName: fullName,
        phone: phoneNumber,
        motorName: selectedMotor,
        paymentType,
        domicile,
        notes: message,
      });
      recordLeadSubmission();
      setIsSubmitted(true);
      window.open(instantWhatsAppUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? `Gagal menyimpan data: ${err.message}. Silakan coba lagi.`
          : 'Gagal menyimpan data pemesanan. Silakan coba lagi.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormError('');
    setFullName('');
    setPhoneNumber('');
    setMessage('');
  };

  return (
    <section id="kontak" className="py-14 sm:py-20 bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 border border-red-200 dark:border-red-700/60 text-red-600 dark:text-red-400 text-xs font-semibold mb-2 sm:mb-3">
            <Send className="w-3.5 h-3.5" />
            <span>Respon Cepat 15 Menit</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            Pemesanan & Konsultasi Sales Counter
          </h2>
          <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-base mt-2 max-w-xl mx-auto">
            Pilih cara yang paling nyaman: Kirim pesanan instan via WhatsApp (tanpa ribet) atau isi formulir online resmi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Form Card with Mobile-First Tabs */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-3xl p-4 sm:p-8 shadow-sm dark:shadow-2xl relative">
            
            {/* Form Mode Selector Tabs */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 p-1.5 bg-slate-100 dark:bg-neutral-900 rounded-2xl border border-slate-200 dark:border-neutral-800 mb-6">
              <button
                type="button"
                onClick={() => setFormMode('quick-wa')}
                className={`min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all ${
                  formMode === 'quick-wa'
                    ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5 fill-current flex-shrink-0" />
                <span>1-Klik WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => setFormMode('form-full')}
                className={`min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 sm:py-3 px-2 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all ${
                  formMode === 'form-full'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Formulir Lengkap</span>
              </button>
            </div>

            {/* TAB 1: QUICK WHATSAPP ORDER */}
            {formMode === 'quick-wa' && (
              <div className="space-y-4 animate-in fade-in duration-200 relative">
                {/* Honeypot anti-spam */}
                <div
                  aria-hidden="true"
                  className="sr-only opacity-0 pointer-events-none absolute -left-[9999px]"
                >
                  <label htmlFor="quick-company-fax">Company Fax</label>
                  <input
                    id="quick-company-fax"
                    name="company_fax"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyFax}
                    onChange={(e) => setCompanyFax(e.target.value)}
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs font-semibold text-red-600 dark:text-red-300"
                  >
                    {formError}
                  </div>
                )}

                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-800 dark:text-emerald-300">
                  <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span>Cukup pilih motor dan klik kirim, pesan WhatsApp tersusun otomatis!</span>
                </div>

                {/* Pilihan Motor */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1.5">
                    1. Pilih Model Motor:
                  </label>
                  <select
                    value={selectedMotor}
                    onChange={(e) => setSelectedMotor(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-emerald-500 rounded-xl px-4 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white font-semibold outline-none transition-colors"
                  >
                    {unitList.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} ({m.priceFormatted})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Rencana Pembayaran */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1.5">
                    2. Rencana Pembelian:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentType('Kredit')}
                      className={`min-h-[44px] py-3 px-3 rounded-xl text-xs font-bold border active:scale-95 transition-all ${
                        paymentType === 'Kredit'
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                          : 'bg-slate-50 dark:bg-neutral-900 text-slate-600 dark:text-neutral-400 border-slate-200 dark:border-neutral-800 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Kredit (DP Ringan)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('Cash')}
                      className={`min-h-[44px] py-3 px-3 rounded-xl text-xs font-bold border active:scale-95 transition-all ${
                        paymentType === 'Cash'
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                          : 'bg-slate-50 dark:bg-neutral-900 text-slate-600 dark:text-neutral-400 border-slate-200 dark:border-neutral-800 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Cash (Tunai)
                    </button>
                  </div>
                </div>

                {/* Nama Singkat, No. WA & Domisili (Opsional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1.5">
                      Nama Anda (Opsional):
                    </label>
                    <input
                      type="text"
                      maxLength={LEAD_NAME_MAX}
                      placeholder="Contoh: Pak Budi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1.5">
                      No. WhatsApp Anda (Opsional):
                    </label>
                    <input
                      type="tel"
                      placeholder="0822xxxxxxxx"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1.5">
                    Wilayah Anda:
                  </label>
                  <select
                    value={domicile}
                    onChange={(e) => setDomicile(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white outline-none transition-colors"
                  >
                    <option value="Kota Blitar">Kota Blitar</option>
                    <option value="Kabupaten Blitar">Kabupaten Blitar</option>
                    <option value="Kabupaten Kediri">Kediri</option>
                    <option value="Kabupaten Tulungagung">Tulungagung</option>
                    <option value="Malang / Sekitarnya">Malang / Sekitarnya</option>
                  </select>
                </div>

                {/* Big Instant WhatsApp Button (Simpan Lead ke Supabase -> Buka WA) */}
                <div className="pt-2">
                  <button
                    type="button"
                    disabled={isQuickSending}
                    onClick={handleQuickWhatsApp}
                    className="min-h-[52px] w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 hover:from-emerald-500 hover:to-green-400 active:scale-[0.98] text-white font-black py-4 px-6 rounded-2xl text-sm sm:text-base shadow-xl shadow-emerald-950/20 transition-transform disabled:opacity-60"
                  >
                    {isQuickSending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Menyimpan &amp; Membuka WhatsApp...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5 fill-white" />
                        <span>Kirim Pesanan via WhatsApp Sekarang</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-slate-500 dark:text-neutral-400 text-center mt-2.5">
                    Langsung terhubung dengan {salesInfo.salesName} ({salesInfo.salesRole} {salesInfo.dealerName}).
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: FULL FORM REGULER */}
            {formMode === 'form-full' && (
              <>
                {isSubmitted ? (
                  <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
                    <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-300 dark:border-emerald-500/40">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      Permintaan Berhasil Terkirim!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-300 max-w-md mx-auto">
                      Terima kasih <strong className="text-slate-900 dark:text-white">{fullName}</strong>. {salesInfo.salesRole} kami, <strong className="text-red-500">{salesInfo.salesName}</strong>, akan segera menghubungi Anda di nomor <strong className="text-emerald-600 dark:text-emerald-400">{phoneNumber}</strong>.
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                      <a
                        href={instantWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-5 rounded-xl text-xs transition-colors shadow-lg active:scale-95"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Langsung Chat Sales di WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[44px] w-full sm:w-auto px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-300 font-semibold rounded-xl text-xs transition-colors active:scale-95 border border-slate-200 dark:border-neutral-700"
                      >
                        Kirim Form Baru
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitFull} className="space-y-3.5 animate-in fade-in duration-200 relative">
                    {/* Honeypot anti-spam */}
                    <div
                      aria-hidden="true"
                      className="sr-only opacity-0 pointer-events-none absolute -left-[9999px]"
                    >
                      <label htmlFor="full-company-fax">Company Fax</label>
                      <input
                        id="full-company-fax"
                        name="company_fax"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={companyFax}
                        onChange={(e) => setCompanyFax(e.target.value)}
                      />
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs font-semibold text-red-600 dark:text-red-300"
                      >
                        {formError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1">
                          Nama Lengkap <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={LEAD_NAME_MAX}
                          placeholder="Nama Anda"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1">
                          No. WhatsApp <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="0822xxxxxxxx"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1">
                          Pilihan Motor
                        </label>
                        <select
                          value={selectedMotor}
                          onChange={(e) => setSelectedMotor(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-3 py-3 text-sm text-slate-900 dark:text-white outline-none transition-colors"
                        >
                          {unitList.map((m) => (
                            <option key={m.id} value={m.name}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1">
                          Sistem Pembelian
                        </label>
                        <select
                          value={paymentType}
                          onChange={(e) => setPaymentType(e.target.value as 'Kredit' | 'Cash')}
                          className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-3 py-3 text-sm text-slate-900 dark:text-white outline-none transition-colors"
                        >
                          <option value="Kredit">Kredit (DP Ringan)</option>
                          <option value="Cash">Cash (Tunai)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-1">
                        Wilayah Domisili
                      </label>
                      <select
                        value={domicile}
                        onChange={(e) => setDomicile(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl px-3 py-3 text-sm text-slate-900 dark:text-white outline-none transition-colors"
                      >
                        <option value="Kota Blitar">Kota Blitar</option>
                        <option value="Kabupaten Blitar">Kabupaten Blitar</option>
                        <option value="Kabupaten Kediri">Kediri</option>
                        <option value="Kabupaten Tulungagung">Tulungagung</option>
                        <option value="Malang / Sekitarnya">Malang / Sekitarnya</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300">
                          Pesan / Permintaan Simulasi DP
                        </label>
                        <span className="text-[11px] text-slate-400 dark:text-neutral-500 font-medium">
                          {message.length}/{LEAD_NOTES_MAX}
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        maxLength={LEAD_NOTES_MAX}
                        placeholder="Tulis pesan atau pertanyaan di sini..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-neutral-900 border border-slate-300 dark:border-neutral-700 focus:border-red-500 rounded-xl p-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 outline-none transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[48px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-xl text-sm shadow-xl shadow-red-950/20 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Mengirim Formulir...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Formulir Pemesanan</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </>
            )}

          </div>

          {/* Right Column: Dealer Info & Direct Sales Contact Card */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            
            {/* Sales Counter Card */}
            <div className="bg-white dark:bg-gradient-to-br dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-sm dark:shadow-xl">
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-200 dark:border-neutral-800">
                {salesInfo.avatarUrl ? (
                  <img
                    src={salesInfo.avatarUrl}
                    alt={salesInfo.salesName}
                    className="w-14 h-14 rounded-2xl object-cover shadow-lg flex-shrink-0 border border-red-500/30"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white text-xl font-black shadow-lg flex-shrink-0">
                    {salesInfo.initials}
                  </div>
                )}
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800 text-[10px] font-bold mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {salesInfo.salesRole} Online
                  </div>
                  <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                    {salesInfo.salesName}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-neutral-400">
                    Spesialis Penjualan Honda Blitar Raya
                  </p>
                </div>
              </div>

              <div className="py-4 space-y-2.5 text-xs text-slate-600 dark:text-neutral-300">
                {salesInfo.address?.trim() && salesInfo.address.trim() !== '-' && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>{salesInfo.address.trim()}</span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{salesInfo.operationalHours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{salesInfo.phoneDisplay}</span>
                </div>
              </div>

              {/* Instant WhatsApp Direct CTA */}
              <div className="pt-2">
                <a
                  href={salesInfo.defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-500 active:scale-95 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-transform shadow-md shadow-emerald-950/20"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat Langsung {salesInfo.salesShortName} via WA</span>
                </a>
              </div>
            </div>

            {/* Syarat Pengajuan Kredit Box */}
            <div className="bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-3xl p-5 text-xs text-slate-600 dark:text-neutral-300 space-y-2.5 shadow-sm">
              <h5 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-amber-500" />
                Persyaratan Kredit Ringkas:
              </h5>
              <ul className="space-y-1 text-slate-500 dark:text-neutral-400 list-disc list-inside text-[11px] sm:text-xs">
                <li>KTP Suami & Istri / Orang Tua</li>
                <li>Kartu Keluarga (KK)</li>
                <li>Bukti Penghasilan / Usaha</li>
                <li>Proses pengajuan dibantu sampai tuntas</li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
