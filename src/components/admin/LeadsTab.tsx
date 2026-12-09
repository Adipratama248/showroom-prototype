'use client';

import React, { useMemo, useState } from 'react';
import {
  MessageCircle,
  MapPin,
  Clock,
  Bike,
  Search,
  X,
  Phone,
  Trash2,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import {
  LeadItem,
  LeadStatus,
  buildWhatsAppUrl,
  formatPhoneDisplay,
} from '@/data/motorcycles';
import { useShowroom } from '@/context/ShowroomContext';

interface LeadsTabProps {
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

const STATUS_OPTIONS: LeadStatus[] = ['Baru', 'Dihubungi', 'Closing'];

function getStatusStyle(status: LeadStatus): string {
  switch (status) {
    case 'Baru':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'Dihubungi':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Closing':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
}

export default function LeadsTab({ onNotify }: LeadsTabProps) {
  const { leads, salesInfo, promo, updateLeadStatus, deleteLead } = useShowroom();
  const [statusFilter, setStatusFilter] = useState<'Semua' | LeadStatus>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<LeadItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const counts = useMemo(
    () => ({
      total: leads.length,
      Baru: leads.filter((l) => l.status === 'Baru').length,
      Dihubungi: leads.filter((l) => l.status === 'Dihubungi').length,
      Closing: leads.filter((l) => l.status === 'Closing').length,
    }),
    [leads]
  );

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === 'Semua' || lead.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        lead.customerName.toLowerCase().includes(q) ||
        lead.motorName.toLowerCase().includes(q) ||
        lead.domicile.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q)
      );
    });
  }, [leads, statusFilter, searchQuery]);

  const buildFollowUpUrl = (lead: LeadItem) => {
    const text =
      `Halo ${lead.customerName}, perkenalkan saya ${salesInfo.salesShortName} (${salesInfo.salesName}) dari ${salesInfo.dealerName}.\n\n` +
      `Menindaklanjuti minat Bapak/Ibu untuk unit *${lead.motorName}* (${lead.paymentType}), kebetulan saat ini sedang ada *${promo.title}*.\n` +
      `Apakah ada waktu untuk saya bantu kirimkan rincian harga / simulasi angsuran terbaiknya? Terima kasih.`;
    return buildWhatsAppUrl(text, lead.phone);
  };

  const handleStatusChange = async (lead: LeadItem, nextStatus: LeadStatus) => {
    setUpdatingId(lead.id);
    try {
      await updateLeadStatus(lead.id, nextStatus);
      onNotify(`Status lead "${lead.customerName}" diubah ke ${nextStatus}.`);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal memperbarui status lead.',
        'error'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteLead(deleteTarget.id);
      onNotify(`Lead "${deleteTarget.customerName}" berhasil dihapus.`);
      setDeleteTarget(null);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal menghapus lead.',
        'error'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Total Leads</span>
          <span className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5 block">
            {counts.total}
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Baru Masuk</span>
          <span className="text-xl sm:text-2xl font-black text-red-600 mt-0.5 block">
            {counts.Baru}
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Dihubungi</span>
          <span className="text-xl sm:text-2xl font-black text-amber-600 mt-0.5 block">
            {counts.Dihubungi}
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Closing</span>
          <span className="text-xl sm:text-2xl font-black text-emerald-600 mt-0.5 block">
            {counts.Closing}
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Cari nama calon pembeli, motor, atau wilayah..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[42px] bg-slate-50 border border-slate-200 focus:border-red-500 focus:bg-white rounded-xl pl-10 pr-9 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] flex items-center justify-center text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(['Semua', ...STATUS_OPTIONS] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                statusFilter === tab
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredLeads.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <p className="text-sm font-bold text-slate-700">Belum ada leads yang sesuai filter</p>
          <p className="text-xs text-slate-500 mt-1">
            Pengunjung yang mengisi formulir di halaman utama otomatis masuk ke daftar ini.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Cards (< md) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{lead.customerName}</h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        {formatPhoneDisplay(lead.phone)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-red-500" />
                        {lead.domicile}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 font-semibold whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    {lead.createdAt}
                  </span>
                </div>

                {/* Motor & Payment */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                      <Bike className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                      {lead.motorName}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                      {lead.paymentType}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    &ldquo;{lead.notes}&rdquo;
                  </p>
                </div>

                {/* Status Dropdown + Follow Up WA + Delete */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="w-32 flex-shrink-0">
                    <label className="sr-only" htmlFor={`lead-status-mobile-${lead.id}`}>
                      Status Lead
                    </label>
                    <select
                      id={`lead-status-mobile-${lead.id}`}
                      disabled={updatingId === lead.id}
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead, e.target.value as LeadStatus)}
                      className={`w-full min-h-[42px] px-2.5 py-2 rounded-xl border text-xs font-extrabold outline-none cursor-pointer disabled:opacity-60 ${getStatusStyle(lead.status)}`}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-white text-slate-900">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <a
                    href={buildFollowUpUrl(lead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-extrabold shadow-xs transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Follow Up WA</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(lead)}
                    aria-label={`Hapus lead ${lead.customerName}`}
                    className="min-w-[42px] min-h-[42px] rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center active:scale-95 transition-transform flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (>= md) */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Calon Pembeli</th>
                    <th className="py-3.5 px-4">Minat Unit</th>
                    <th className="py-3.5 px-4">Catatan</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Tindak Lanjut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{lead.customerName}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {formatPhoneDisplay(lead.phone)}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {lead.domicile} · {lead.createdAt}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{lead.motorName}</div>
                        <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {lead.paymentType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {lead.notes}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          aria-label={`Status untuk ${lead.customerName}`}
                          disabled={updatingId === lead.id}
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead, e.target.value as LeadStatus)}
                          className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-extrabold outline-none cursor-pointer disabled:opacity-60 ${getStatusStyle(lead.status)}`}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-white text-slate-900">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <a
                            href={buildFollowUpUrl(lead)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold shadow-xs transition-all whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5 fill-white" />
                            <span>Follow Up WA</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(lead)}
                            aria-label={`Hapus lead ${lead.customerName}`}
                            className="min-w-[38px] min-h-[38px] rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 inline-flex items-center justify-center active:scale-95 transition-transform"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Delete Lead Confirmation Modal */}
      {deleteTarget && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-lead-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          onClick={() => !isDeleting && setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 id="delete-lead-dialog-title" className="text-base font-black text-slate-900">
                Hapus Data Lead?
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Data calon pembeli berikut akan dihapus permanen dari daftar leads masuk.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <p className="text-xs font-black text-slate-900">{deleteTarget.customerName}</p>
              <p className="text-[11px] font-semibold text-slate-500">
                {deleteTarget.motorName} · {formatPhoneDisplay(deleteTarget.phone)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold active:scale-95 transition-transform disabled:opacity-60"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="min-h-[44px] rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold active:scale-95 transition-transform inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{isDeleting ? 'Menghapus...' : 'Ya, Hapus'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
