'use client';

import React, { useRef, useState } from 'react';
import {
  Save,
  Upload,
  Trash2,
  Phone,
  Clock,
  MapPin,
  User,
  MessageCircle,
  Mail,
  Building2,
  FileText,
  ExternalLink,
  Loader2,
  Share2,
  Globe,
} from 'lucide-react';
import { formatPhoneDisplay, formatWhatsappNumber } from '@/lib/whatsapp';
import { getInitials, useShowroom } from '@/context/ShowroomContext';
import {
  IMAGE_ACCEPT_ATTR,
  PDF_ACCEPT_ATTR,
  uploadBrochurePdf,
  uploadImageAsset,
  validateImageFile,
  validatePdfFile,
} from '@/lib/supabase/storage';

interface ProfileTabProps {
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

export default function ProfileTab({ onNotify }: ProfileTabProps) {
  const { salesProfile, updateSalesProfile } = useShowroom();

  const [dealerName, setDealerName] = useState(salesProfile.dealerName);
  const [salesName, setSalesName] = useState(salesProfile.salesName);
  const [salesShortName, setSalesShortName] = useState(salesProfile.salesShortName);
  const [whatsappRaw, setWhatsappRaw] = useState(salesProfile.whatsappRaw);
  const [email, setEmail] = useState(salesProfile.email);
  const [operationalHours, setOperationalHours] = useState(salesProfile.operationalHours);
  const [address, setAddress] = useState(salesProfile.address);
  const [avatarUrl, setAvatarUrl] = useState(salesProfile.avatarUrl);
  const [brochureUrl, setBrochureUrl] = useState(salesProfile.brochureUrl);
  const [instagramUrl, setInstagramUrl] = useState(salesProfile.instagramUrl);
  const [facebookUrl, setFacebookUrl] = useState(salesProfile.facebookUrl);
  const [tiktokUrl, setTiktokUrl] = useState(salesProfile.tiktokUrl);
  const [youtubeUrl, setYoutubeUrl] = useState(salesProfile.youtubeUrl);

  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isUploadingBrochure, setIsUploadingBrochure] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const brochureInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      onNotify(validationError, 'error');
      if (avatarInputRef.current) avatarInputRef.current.value = '';
      return;
    }

    setIsUploadingAvatar(true);
    try {
      const publicUrl = await uploadImageAsset(file, 'avatars', 512);
      setAvatarUrl(publicUrl);
      onNotify('Foto profil berhasil diunggah. Klik Simpan untuk menerapkan.');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal mengunggah foto profil.',
        'error'
      );
    } finally {
      setIsUploadingAvatar(false);
      if (avatarInputRef.current) avatarInputRef.current.value = '';
    }
  };

  const handleBrochureUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validatePdfFile(file);
    if (validationError) {
      onNotify(validationError, 'error');
      if (brochureInputRef.current) brochureInputRef.current.value = '';
      return;
    }

    setIsUploadingBrochure(true);
    try {
      const publicUrl = await uploadBrochurePdf(file);
      setBrochureUrl(publicUrl);
      onNotify('File brosur PDF berhasil diunggah. Klik Simpan untuk menerapkan.');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal mengunggah file brosur PDF.',
        'error'
      );
    } finally {
      setIsUploadingBrochure(false);
      if (brochureInputRef.current) brochureInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedWa = formatWhatsappNumber(whatsappRaw);
    if (!cleanedWa) {
      onNotify('Nomor WhatsApp tidak valid. Masukkan angka nomor telepon yang benar.', 'error');
      return;
    }
    setIsSaving(true);
    try {
      await updateSalesProfile({
        dealerName: dealerName.trim() || salesProfile.dealerName,
        salesName: salesName.trim() || salesProfile.salesName,
        salesShortName:
          salesShortName.trim() || salesName.trim().split(' ')[0] || salesProfile.salesShortName,
        whatsappRaw: cleanedWa,
        email: email.trim() || salesProfile.email,
        operationalHours: operationalHours.trim() || salesProfile.operationalHours,
        address: address.trim(),
        avatarUrl,
        brochureUrl,
        instagramUrl: instagramUrl.trim(),
        facebookUrl: facebookUrl.trim(),
        tiktokUrl: tiktokUrl.trim(),
        youtubeUrl: youtubeUrl.trim(),
      });
      setWhatsappRaw(cleanedWa);
      onNotify('Profil sales & pengaturan dealer berhasil disimpan ke database!');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal menyimpan pengaturan ke database.',
        'error'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const waCleanPreview = formatWhatsappNumber(whatsappRaw);
  const phoneDisplayPreview = waCleanPreview ? formatPhoneDisplay(waCleanPreview) : '-';
  const initialsPreview = getInitials(salesName || salesProfile.salesName);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Main Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5"
      >
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900">
            Profil Sales & Kontak Dealer
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Data ini otomatis terhubung ke header, footer, tombol WhatsApp, brosur PDF, dan kartu sales website.
          </p>
        </div>

        {/* Avatar Preview & Upload */}
        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="relative flex-shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={salesName}
                className="w-20 h-20 rounded-full object-cover border-2 border-red-500/40 shadow-md"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white font-black text-2xl shadow-md">
                {initialsPreview}
              </div>
            )}
            <span className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2 w-full">
            <div>
              <p className="text-sm font-black text-slate-900">Foto Profil Sales</p>
              <p className="text-[11px] text-slate-500">
                Diunggah ke Supabase Storage & tampil di kartu sales halaman depan.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <input
                ref={avatarInputRef}
                type="file"
                accept={IMAGE_ACCEPT_ATTR}
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={isUploadingAvatar || isSaving}
                onClick={() => avatarInputRef.current?.click()}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold shadow-2xs transition-colors disabled:opacity-60"
              >
                {isUploadingAvatar ? (
                  <Loader2 className="w-3.5 h-3.5 text-red-600 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-red-600" />
                )}
                <span>{isUploadingAvatar ? 'Mengunggah...' : 'Upload Foto Profil'}</span>
              </button>

              {avatarUrl && (
                <button
                  type="button"
                  onClick={() => setAvatarUrl('')}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-bold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Foto</span>
                </button>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              Format JPG/PNG/WebP, maks. 3 MB
            </p>
          </div>
        </div>

        {/* Dealer Name */}
        <div>
          <label htmlFor="dealer-name" className="block text-xs font-bold text-slate-700 mb-1.5">
            Nama Dealer (Header & Footer Website)
          </label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="dealer-name"
              type="text"
              required
              value={dealerName}
              onChange={(e) => setDealerName(e.target.value)}
              placeholder="Contoh: Oca Motor Honda Blitar"
              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-semibold text-slate-900 outline-none"
            />
          </div>
        </div>

        {/* Sales Name & Nickname */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="sales-name" className="block text-xs font-bold text-slate-700 mb-1.5">
              Nama Lengkap Sales
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="sales-name"
                type="text"
                required
                value={salesName}
                onChange={(e) => setSalesName(e.target.value)}
                placeholder="Contoh: Ajeng Devi Oktaviani"
                className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-semibold text-slate-900 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sales-short" className="block text-xs font-bold text-slate-700 mb-1.5">
              Nama Panggilan (Sapaan WA)
            </label>
            <input
              id="sales-short"
              type="text"
              required
              value={salesShortName}
              onChange={(e) => setSalesShortName(e.target.value)}
              placeholder="Contoh: Mbak Devi"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-semibold text-slate-900 outline-none"
            />
          </div>
        </div>

        {/* WhatsApp & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="sales-wa" className="block text-xs font-bold text-slate-700 mb-1.5">
              Nomor WhatsApp
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="sales-wa"
                type="tel"
                required
                value={whatsappRaw}
                onChange={(e) => setWhatsappRaw(e.target.value)}
                placeholder="082264470003 atau 6282264470003"
                className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-semibold text-slate-900 outline-none"
              />
            </div>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">
              {waCleanPreview
                ? `Tautan aktif: wa.me/${waCleanPreview} (otomatis diformat saat simpan)`
                : 'Masukkan nomor WhatsApp valid (contoh: 0822-6447-0003)'}
            </p>
          </div>

          <div>
            <label htmlFor="dealer-email" className="block text-xs font-bold text-slate-700 mb-1.5">
              Email Resmi Dealer
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="dealer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sales@hondablitar-resmi.id"
                className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Open Hours */}
        <div>
          <label htmlFor="sales-hours" className="block text-xs font-bold text-slate-700 mb-1.5">
            Jam Buka Showroom
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="sales-hours"
              type="text"
              required
              value={operationalHours}
              onChange={(e) => setOperationalHours(e.target.value)}
              placeholder="Setiap Hari 08.00 - 17.00 WIB"
              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label htmlFor="sales-address" className="block text-xs font-bold text-slate-700 mb-1.5">
            Alamat Dealer <span className="text-slate-400 font-normal">(Opsional)</span>
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            <textarea
              id="sales-address"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Kosongkan jika alamat belum ingin ditampilkan di website..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
            />
          </div>
        </div>

        {/* Social Media Links */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center flex-shrink-0">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-black text-slate-900">Link Media Sosial Resmi (Opsional)</p>
              <p className="text-[11px] text-slate-500">
                Tombol media sosial di Footer hanya muncul untuk platform yang URL-nya diisi.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="social-instagram" className="block text-xs font-bold text-slate-700 mb-1">
                Instagram URL
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="social-instagram"
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://instagram.com/ocamotor.blitar"
                  className="w-full min-h-[42px] pl-10 pr-3.5 py-2 rounded-xl bg-white border border-slate-300 focus:border-red-500 text-sm text-slate-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="social-facebook" className="block text-xs font-bold text-slate-700 mb-1">
                Facebook URL
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="social-facebook"
                  type="url"
                  value={facebookUrl}
                  onChange={(e) => setFacebookUrl(e.target.value)}
                  placeholder="https://facebook.com/ocamotorblitar"
                  className="w-full min-h-[42px] pl-10 pr-3.5 py-2 rounded-xl bg-white border border-slate-300 focus:border-red-500 text-sm text-slate-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="social-tiktok" className="block text-xs font-bold text-slate-700 mb-1">
                TikTok URL
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="social-tiktok"
                  type="url"
                  value={tiktokUrl}
                  onChange={(e) => setTiktokUrl(e.target.value)}
                  placeholder="https://tiktok.com/@ocamotor.blitar"
                  className="w-full min-h-[42px] pl-10 pr-3.5 py-2 rounded-xl bg-white border border-slate-300 focus:border-red-500 text-sm text-slate-900 outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="social-youtube" className="block text-xs font-bold text-slate-700 mb-1">
                YouTube URL
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="social-youtube"
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://youtube.com/@ocamotorblitar"
                  className="w-full min-h-[42px] pl-10 pr-3.5 py-2 rounded-xl bg-white border border-slate-300 focus:border-red-500 text-sm text-slate-900 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Brochure PDF Upload */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900">Brosur Pricelist (PDF)</p>
                <p className="text-[11px] text-slate-500">
                  Jika diunggah, pengunjung bisa langsung mengunduh PDF dari seksi Pricelist.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={brochureInputRef}
              type="file"
              accept={PDF_ACCEPT_ATTR}
              onChange={handleBrochureUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={isUploadingBrochure || isSaving}
              onClick={() => brochureInputRef.current?.click()}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold shadow-2xs transition-colors disabled:opacity-60"
            >
              {isUploadingBrochure ? (
                <Loader2 className="w-3.5 h-3.5 text-red-600 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5 text-red-600" />
              )}
              <span>
                {isUploadingBrochure
                  ? 'Mengunggah PDF...'
                  : brochureUrl
                    ? 'Ganti Brosur PDF'
                    : 'Upload Brosur PDF'}
              </span>
            </button>

            {brochureUrl && (
              <>
                <a
                  href={brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Lihat PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setBrochureUrl('')}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-bold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </>
            )}
          </div>
          <p className="text-[11px] text-slate-500">
            Format PDF, maks. 5 MB
          </p>
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={isSaving || isUploadingAvatar || isUploadingBrochure}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md shadow-red-600/20 transition-all disabled:opacity-60"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Profil Sales'}</span>
          </button>
        </div>
      </form>

      {/* Right Column: Live Card Preview */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Preview Kartu Sales di Website
          </span>
          <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={salesName}
                className="w-12 h-12 rounded-full object-cover border border-red-200 flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                {initialsPreview}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-black text-slate-900 truncate">
                  {salesName || 'Nama Sales'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Online
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate">
                {salesProfile.salesRole} · {dealerName || salesProfile.dealerName}
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span className="font-semibold text-slate-800">{phoneDisplayPreview}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span className="truncate">{email || '-'}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>{operationalHours || '-'}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{address.trim() && address.trim() !== '-' ? address.trim() : 'Disembunyikan (kosong)'}</span>
            </div>
            <div className="flex items-start gap-2.5 pt-1 border-t border-slate-100">
              <Share2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <span>
                Media Sosial:{' '}
                <strong className="text-slate-800">
                  {[
                    instagramUrl.trim() && 'Instagram',
                    facebookUrl.trim() && 'Facebook',
                    tiktokUrl.trim() && 'TikTok',
                    youtubeUrl.trim() && 'YouTube',
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Belum diisi (disembunyikan)'}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-2.5 pt-1 border-t border-slate-100">
              <FileText className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>
                Brosur PDF:{' '}
                <strong className={brochureUrl ? 'text-emerald-600' : 'text-slate-400'}>
                  {brochureUrl ? 'Tersedia untuk diunduh' : 'Belum diunggah (fallback ke WA)'}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
