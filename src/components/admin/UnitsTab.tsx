'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Star,
  CheckCircle2,
  EyeOff,
  AlertTriangle,
  Image as ImageIcon,
  Loader2,
} from 'lucide-react';
import {
  MOTOR_FAMILIES,
  Motorcycle,
  formatRupiah,
  resolveSpecProfile,
} from '@/data/motorcycles';
import { UnitInput, useShowroom } from '@/context/ShowroomContext';
import {
  IMAGE_ACCEPT_ATTR,
  uploadImageAsset,
  validateImageFile,
} from '@/lib/supabase/storage';

interface UnitsTabProps {
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

const PRESET_IMAGES = MOTOR_FAMILIES.map((f) => ({
  label: f.shortLabel,
  src: f.image,
}));

const EMPTY_FORM: UnitInput = {
  name: '',
  family: 'beat',
  category: 'Honda BeAT',
  variant: '',
  engineCc: '109,5 cc',
  fuelTank: '4,2 Liter',
  price: 21500000,
  dpMin: 500000,
  installment36: 910000,
  image: '/images/motors/beat.jpg',
  isActive: true,
  showInHero: false,
};

export default function UnitsTab({ onNotify }: UnitsTabProps) {
  const { motorcycles, addMotorcycle, updateMotorcycle, deleteMotorcycle } = useShowroom();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModel, setSelectedModel] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Motorcycle | null>(null);
  const [formState, setFormState] = useState<UnitInput>(EMPTY_FORM);
  const [customModelMode, setCustomModelMode] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [busyToggleId, setBusyToggleId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Motorcycle | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const modelFilterOptions = useMemo(() => {
    const categories = Array.from(new Set(motorcycles.map((m) => m.category)));
    return ['Semua', ...categories];
  }, [motorcycles]);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return motorcycles.filter((m) => {
      const matchesModel = selectedModel === 'Semua' || m.category === selectedModel;
      if (!matchesModel) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.variant.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    });
  }, [motorcycles, searchQuery, selectedModel]);

  const activeCount = useMemo(
    () => motorcycles.filter((m) => m.isActive !== false).length,
    [motorcycles]
  );
  const heroCount = useMemo(
    () => motorcycles.filter((m) => m.isActive !== false && m.showInHero).length,
    [motorcycles]
  );

  const openAddModal = () => {
    setEditingUnit(null);
    setCustomModelMode(false);
    setFormState(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (unit: Motorcycle) => {
    const isKnownFamily = MOTOR_FAMILIES.some((f) => f.id === unit.family);
    setEditingUnit(unit);
    setCustomModelMode(!isKnownFamily);
    setFormState({
      name: unit.name,
      family: unit.family,
      category: unit.category,
      variant: unit.variant,
      engineCc: unit.spec.displacement,
      fuelTank: unit.spec.fuelCapacity,
      price: unit.price,
      dpMin: unit.dpMin,
      installment36: unit.installment36,
      image: unit.image,
      isActive: unit.isActive !== false,
      showInHero: Boolean(unit.showInHero),
      sortOrder: unit.sortOrder,
    });
    setModalOpen(true);
  };

  const handleFamilySelect = (value: string) => {
    if (value === '__custom__') {
      setCustomModelMode(true);
      setFormState((prev) => ({
        ...prev,
        family: 'honda-baru',
        category: '',
      }));
      return;
    }
    setCustomModelMode(false);
    const fam = MOTOR_FAMILIES.find((f) => f.id === value);
    if (!fam) return;
    const defaultSpec = resolveSpecProfile(fam.name, formState.variant);
    setFormState((prev) => {
      const nextName =
        !editingUnit && prev.variant.trim()
          ? `${fam.name} ${prev.variant.trim()}`
          : !editingUnit
            ? fam.name
            : prev.name;
      return {
        ...prev,
        family: fam.id,
        category: fam.name,
        engineCc: editingUnit ? prev.engineCc : defaultSpec.displacement,
        fuelTank: editingUnit ? prev.fuelTank : defaultSpec.fuelCapacity,
        image: editingUnit ? prev.image : fam.image,
        name: nextName,
      };
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      onNotify(validationError, 'error');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const publicUrl = await uploadImageAsset(file, 'motors', 1080);
      setFormState((prev) => ({ ...prev, image: publicUrl }));
      onNotify('Foto unit berhasil diunggah ke storage.');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal mengunggah foto. Coba pilih gambar lain.',
        'error'
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleQuickToggle = async (
    unit: Motorcycle,
    patch: Partial<UnitInput>,
    successMsg: string
  ) => {
    setBusyToggleId(unit.id);
    try {
      await updateMotorcycle(unit.id, patch);
      onNotify(successMsg);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal memperbarui status unit.',
        'error'
      );
    } finally {
      setBusyToggleId(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedCategory = formState.category.trim() || 'Honda Lainnya';
    const trimmedVariant = formState.variant.trim() || 'Standar';

    if (!trimmedName) {
      onNotify('Nama motor wajib diisi.', 'error');
      return;
    }

    const familySlug = customModelMode
      ? trimmedCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'custom'
      : formState.family;

    const payload: UnitInput = {
      ...formState,
      name: trimmedName,
      category: trimmedCategory,
      family: familySlug,
      variant: trimmedVariant,
      engineCc: formState.engineCc?.trim() || '',
      fuelTank: formState.fuelTank?.trim() || '',
      price: Math.max(0, Number(formState.price) || 0),
      dpMin: Math.max(0, Number(formState.dpMin) || 0),
      installment36: Math.max(0, Number(formState.installment36) || 0),
    };

    setIsSaving(true);
    try {
      if (editingUnit) {
        await updateMotorcycle(editingUnit.id, payload);
        onNotify(`Unit "${payload.name}" berhasil diperbarui.`);
      } else {
        await addMotorcycle(payload);
        onNotify(`Unit baru "${payload.name}" berhasil ditambahkan.`);
      }
      setModalOpen(false);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal menyimpan data unit ke database.',
        'error'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteMotorcycle(deleteTarget.id);
      onNotify(`Unit "${deleteTarget.name}" telah dihapus.`);
      setDeleteTarget(null);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Gagal menghapus unit dari database.',
        'error'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Compact Stats Row */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Total Varian</span>
          <span className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5 block">
            {motorcycles.length}
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Unit Aktif</span>
          <span className="text-xl sm:text-2xl font-black text-emerald-600 mt-0.5 block">
            {activeCount}
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500 block">Tampil di Hero</span>
          <span className="text-xl sm:text-2xl font-black text-amber-600 mt-0.5 block">
            {heroCount}
          </span>
        </div>
      </div>

      {/* Search & Add Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari unit (misal: BeAT, PCX, Stylo ABS)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] bg-slate-50 border border-slate-200 focus:border-red-500 focus:bg-white rounded-xl pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors"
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

          <button
            type="button"
            onClick={openAddModal}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-sm shadow-red-600/20 transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Unit</span>
          </button>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {modelFilterOptions.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedModel(cat)}
              className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                selectedModel === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredUnits.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <p className="text-sm font-bold text-slate-700">Unit tidak ditemukan</p>
          <p className="text-xs text-slate-500 mt-1">
            Coba ubah kata kunci pencarian atau tambah unit baru.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedModel('Semua');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
          >
            Tampilkan Semua Unit
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Cards View (< md) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filteredUnits.map((unit) => {
              const isActive = unit.isActive !== false;
              const inHero = Boolean(unit.showInHero);
              const isBusy = busyToggleId === unit.id;
              return (
                <div
                  key={unit.id}
                  className={`bg-white border rounded-2xl p-3.5 shadow-xs space-y-3 transition-opacity ${
                    isActive ? 'border-slate-200' : 'border-slate-200/80 opacity-75 bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={unit.image}
                      alt={unit.name}
                      className="w-20 h-16 rounded-xl object-cover bg-slate-100 border border-slate-200 flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {unit.category}
                        </span>
                        {inHero && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                            <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                            Hero
                          </span>
                        )}
                        {!isActive && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                            <EyeOff className="w-2.5 h-2.5" />
                            Nonaktif
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-black text-slate-900 leading-snug">
                        {unit.name}
                      </h3>
                    </div>
                  </div>

                  {/* Price Grid */}
                  <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-100 text-center">
                    <div className="bg-slate-50 rounded-xl p-2 border border-slate-100">
                      <span className="text-[10px] text-slate-500 block">Harga OTR</span>
                      <span className="text-xs font-black text-slate-900 block mt-0.5">
                        {unit.priceFormatted}
                      </span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2 border border-slate-100">
                      <span className="text-[10px] text-slate-500 block">DP Bayar</span>
                      <span className="text-xs font-bold text-amber-600 block mt-0.5">
                        {unit.dpFormatted}
                      </span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2 border border-slate-100">
                      <span className="text-[10px] text-slate-500 block">Angs 36x</span>
                      <span className="text-xs font-bold text-red-600 block mt-0.5">
                        {formatRupiah(unit.installment36)}
                      </span>
                    </div>
                  </div>

                  {/* Quick Toggles & Action Buttons */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          handleQuickToggle(
                            unit,
                            { showInHero: !inHero },
                            !inHero
                              ? `${unit.name} ditampilkan di Hero.`
                              : `${unit.name} disembunyikan dari Hero.`
                          )
                        }
                        className={`min-h-[38px] px-2.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1 transition-colors disabled:opacity-50 ${
                          inHero
                            ? 'bg-amber-50 border-amber-300 text-amber-700'
                            : 'bg-white border-slate-200 text-slate-500'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${inHero ? 'fill-amber-500 text-amber-500' : ''}`} />
                        <span>Hero</span>
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          handleQuickToggle(
                            unit,
                            { isActive: !isActive },
                            !isActive
                              ? `${unit.name} diaktifkan di website.`
                              : `${unit.name} dinonaktifkan.`
                          )
                        }
                        className={`min-h-[38px] px-2.5 rounded-xl text-[11px] font-bold border inline-flex items-center gap-1 transition-colors disabled:opacity-50 ${
                          isActive
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-slate-100 border-slate-200 text-slate-500'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isActive ? 'Aktif' : 'Off'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(unit)}
                        className="min-h-[40px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 active:scale-95 transition-transform"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(unit)}
                        aria-label={`Hapus ${unit.name}`}
                        className="min-w-[40px] min-h-[40px] rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table View (>= md) */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Unit Motor</th>
                    <th className="py-3.5 px-3">Harga OTR</th>
                    <th className="py-3.5 px-3">DP Bayar</th>
                    <th className="py-3.5 px-3">Angs 36x</th>
                    <th className="py-3.5 px-3 text-center">Hero</th>
                    <th className="py-3.5 px-3 text-center">Aktif</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredUnits.map((unit) => {
                    const isActive = unit.isActive !== false;
                    const inHero = Boolean(unit.showInHero);
                    const isBusy = busyToggleId === unit.id;
                    return (
                      <tr
                        key={unit.id}
                        className={`hover:bg-slate-50/80 transition-colors ${!isActive ? 'opacity-65' : ''}`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={unit.image}
                              alt={unit.name}
                              className="w-12 h-10 rounded-lg object-cover bg-slate-100 border border-slate-200 flex-shrink-0"
                            />
                            <div>
                              <div className="font-bold text-slate-900">{unit.name}</div>
                              <div className="text-[11px] text-slate-500">
                                {unit.category} · Varian {unit.variant}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-black text-slate-900 whitespace-nowrap">
                          {unit.priceFormatted}
                        </td>
                        <td className="py-3 px-3 font-semibold text-amber-600 whitespace-nowrap">
                          {unit.dpFormatted}
                        </td>
                        <td className="py-3 px-3 font-semibold text-red-600 whitespace-nowrap">
                          {formatRupiah(unit.installment36)}
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              handleQuickToggle(
                                unit,
                                { showInHero: !inHero },
                                !inHero
                                  ? `${unit.name} ditampilkan di Hero.`
                                  : `${unit.name} disembunyikan dari Hero.`
                              )
                            }
                            title="Toggle tampil di Hero"
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border transition-colors disabled:opacity-50 ${
                              inHero
                                ? 'bg-amber-50 border-amber-300 text-amber-600'
                                : 'bg-white border-slate-200 text-slate-300 hover:text-slate-500'
                            }`}
                          >
                            <Star className={`w-4 h-4 ${inHero ? 'fill-amber-500' : ''}`} />
                          </button>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isActive}
                            disabled={isBusy}
                            onClick={() =>
                              handleQuickToggle(
                                unit,
                                { isActive: !isActive },
                                !isActive
                                  ? `${unit.name} diaktifkan di website.`
                                  : `${unit.name} dinonaktifkan.`
                              )
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:opacity-50 ${
                              isActive ? 'bg-emerald-500' : 'bg-slate-300'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                                isActive ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditModal(unit)}
                              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 transition-colors"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(unit)}
                              className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Hapus</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Add / Edit Unit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => !isSaving && setModalOpen(false)}
        >
          <div
            className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
              <div>
                <h3 className="text-base font-black text-slate-900">
                  {editingUnit ? 'Edit Unit Motor' : 'Tambah Unit Motor Baru'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Perubahan tersimpan ke Supabase & langsung tampil di website.
                </p>
              </div>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setModalOpen(false)}
                className="min-w-[38px] min-h-[38px] rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center"
                aria-label="Tutup modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSave} className="p-5 overflow-y-auto space-y-4">
              {/* Photo Upload + Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Foto Unit Motor
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <div className="w-full sm:w-36 aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0">
                    {formState.image ? (
                      <img
                        src={formState.image}
                        alt="Preview motor"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-400" />
                    )}
                  </div>

                  <div className="flex-1 space-y-2 w-full">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={IMAGE_ACCEPT_ATTR}
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploading || isSaving}
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold transition-colors disabled:opacity-60"
                    >
                      {isUploading ? (
                        <Loader2 className="w-4 h-4 text-red-600 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4 text-red-600" />
                      )}
                      <span>
                        {isUploading ? 'Mengunggah ke Supabase...' : 'Upload Foto dari HP / Laptop'}
                      </span>
                    </button>
                    <p className="text-[11px] text-slate-500">
                      Format JPG/PNG/WebP, maks. 3 MB
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-slate-400 font-semibold w-full">
                        Atau pilih foto bawaan:
                      </span>
                      {PRESET_IMAGES.map((img) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setFormState((prev) => ({ ...prev, image: img.src }))}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                            formState.image === img.src
                              ? 'bg-red-50 border-red-400 text-red-700'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Model / Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategori Model (Seri)
                  </label>
                  <select
                    value={customModelMode ? '__custom__' : formState.family}
                    onChange={(e) => handleFamilySelect(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
                  >
                    {MOTOR_FAMILIES.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                    <option value="__custom__">+ Model Baru Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Varian
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: CBS / ABS / Prestige"
                    value={formState.variant}
                    onChange={(e) => {
                      const variantVal = e.target.value;
                      setFormState((prev) => ({
                        ...prev,
                        variant: variantVal,
                        name: !editingUnit && prev.category ? `${prev.category} ${variantVal}`.trim() : prev.name,
                      }));
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
                  />
                </div>
              </div>

              {customModelMode && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Kategori Model Baru
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Honda ADV 160"
                    value={formState.category}
                    onChange={(e) => {
                      const catVal = e.target.value;
                      setFormState((prev) => ({
                        ...prev,
                        category: catVal,
                        name: !editingUnit && prev.variant ? `${catVal} ${prev.variant}`.trim() : prev.name,
                      }));
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
                  />
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Lengkap Unit (Tampil di Website)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Honda BeAT CBS"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-semibold text-slate-900 outline-none"
                />
              </div>

              {/* Engine CC & Fuel Tank */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kapasitas Mesin
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 109,5 cc"
                    value={formState.engineCc ?? ''}
                    onChange={(e) => setFormState((prev) => ({ ...prev, engineCc: e.target.value }))}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kapasitas Tangki BBM
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 4,2 Liter"
                    value={formState.fuelTank ?? ''}
                    onChange={(e) => setFormState((prev) => ({ ...prev, fuelTank: e.target.value }))}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm text-slate-900 outline-none"
                  />
                </div>
              </div>

              {/* Prices */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Harga OTR (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={50000}
                    required
                    value={formState.price}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, price: Number(e.target.value) }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-bold text-slate-900 outline-none"
                  />
                  <span className="text-[11px] font-semibold text-slate-500 mt-1 block">
                    {formatRupiah(formState.price)}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    DP Bayar (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={50000}
                    required
                    value={formState.dpMin}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, dpMin: Number(e.target.value) }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-bold text-amber-700 outline-none"
                  />
                  <span className="text-[11px] font-semibold text-amber-600 mt-1 block">
                    {formatRupiah(formState.dpMin)}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Angsuran 36x (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    required
                    value={formState.installment36}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, installment36: Number(e.target.value) }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white text-sm font-bold text-red-600 outline-none"
                  />
                  <span className="text-[11px] font-semibold text-red-600 mt-1 block">
                    {formatRupiah(formState.installment36)}/bln
                  </span>
                </div>
              </div>

              {/* Toggles: Hero & Aktif */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <label className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Tampil di Hero</span>
                    <span className="text-[10px] text-slate-500">Sorot di banner atas</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.showInHero}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, showInHero: e.target.checked }))
                    }
                    className="w-5 h-5 accent-red-600 rounded"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Status Aktif</span>
                    <span className="text-[10px] text-slate-500">Tampil di website publik</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formState.isActive}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, isActive: e.target.checked }))
                    }
                    className="w-5 h-5 accent-emerald-600 rounded"
                  />
                </label>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold disabled:opacity-60"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploading}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-red-600/20 transition-all inline-flex items-center gap-2 disabled:opacity-60"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>
                    {isSaving
                      ? 'Menyimpan...'
                      : editingUnit
                        ? 'Simpan Perubahan'
                        : 'Tambahkan Unit'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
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
              <h3 id="delete-dialog-title" className="text-base font-black text-slate-900">
                Hapus Unit Motor?
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Unit berikut akan dihapus permanen dari database katalog dan pricelist website. Jika hanya ingin menyembunyikan sementara, cukup nonaktifkan status <strong>Aktif</strong>.
              </p>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <img
                src={deleteTarget.image}
                alt={deleteTarget.name}
                className="w-14 h-11 rounded-xl object-cover bg-white border border-slate-200 flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-black text-slate-900 truncate">{deleteTarget.name}</p>
                <p className="text-[11px] font-semibold text-slate-500">
                  OTR {deleteTarget.priceFormatted}
                </p>
              </div>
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
