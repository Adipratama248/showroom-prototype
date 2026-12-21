'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  DEFAULT_PROMO_CONFIG,
  DEFAULT_SALES_PROFILE,
  LeadItem,
  LeadStatus,
  MOTOR_FAMILIES,
  Motorcycle,
  PromoConfig,
  SalesProfile,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  formatWhatsappNumber,
  resolveSpecProfile,
} from '@/data/motorcycles';
import { createClient } from '@/lib/supabase/client';
import {
  mapDbLeadToLeadItem,
  mapDbMotorToMotorcycle,
  mapDbPromoToPromoConfig,
  mapDbSettingsToSalesProfile,
} from '@/lib/supabase/mappers';
import { DbLead, DbMotor, DbPromo, DbSiteSettings } from '@/lib/supabase/types';
import { revalidateShowroomPaths } from '@/app/actions';
import { validateLeadInput } from '@/lib/leadValidation';

export interface ShowroomStoreData {
  motorcycles: Motorcycle[];
  promo: PromoConfig;
  salesProfile: SalesProfile;
  leads: LeadItem[];
}

export interface UnitInput {
  name: string;
  family: string;
  category: string;
  variant: string;
  engineCc?: string;
  fuelTank?: string;
  price: number;
  dpMin: number;
  installment36: number;
  image: string;
  isActive: boolean;
  showInHero: boolean;
  sortOrder?: number;
}

export interface NewLeadInput {
  customerName: string;
  phone: string;
  motorName: string;
  paymentType: 'Kredit' | 'Cash';
  domicile: string;
  notes: string;
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'AD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export interface ComputedSalesInfo extends SalesProfile {
  phoneDisplay: string;
  phoneHref: string;
  whatsappClean: string;
  defaultWhatsAppUrl: string;
  initials: string;
}

interface ShowroomContextValue {
  motorcycles: Motorcycle[];
  activeMotorcycles: Motorcycle[];
  heroMotorcycles: Motorcycle[];
  promo: PromoConfig;
  salesProfile: SalesProfile;
  salesInfo: ComputedSalesInfo;
  leads: LeadItem[];
  buildSalesWhatsAppUrl: (message?: string) => string;
  addMotorcycle: (input: UnitInput) => Promise<Motorcycle>;
  updateMotorcycle: (id: string, input: Partial<UnitInput>) => Promise<void>;
  deleteMotorcycle: (id: string) => Promise<void>;
  updatePromo: (promo: PromoConfig) => Promise<void>;
  updateSalesProfile: (profile: Partial<SalesProfile>) => Promise<void>;
  addLead: (lead: NewLeadInput) => Promise<void>;
  updateLeadStatus: (id: string, status: LeadStatus) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  refreshAdminData: () => Promise<void>;
}

const ShowroomContext = createContext<ShowroomContextValue | undefined>(undefined);

const FAMILY_ORDER = new Map<string, number>(MOTOR_FAMILIES.map((f, idx) => [f.id, idx]));

interface ShowroomProviderProps {
  children: React.ReactNode;
  initialData?: Partial<ShowroomStoreData>;
}

export function ShowroomProvider({ children, initialData }: ShowroomProviderProps) {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>(
    initialData?.motorcycles ?? []
  );
  const [promo, setPromo] = useState<PromoConfig>(
    initialData?.promo ?? DEFAULT_PROMO_CONFIG
  );
  const [salesProfile, setSalesProfile] = useState<SalesProfile>(
    initialData?.salesProfile ?? DEFAULT_SALES_PROFILE
  );
  const [leads, setLeads] = useState<LeadItem[]>(initialData?.leads ?? []);

  const activeMotorcycles = useMemo(
    () => motorcycles.filter((m) => m.isActive !== false),
    [motorcycles]
  );

  const heroMotorcycles = useMemo(() => {
    const selected = activeMotorcycles.filter((m) => m.showInHero);
    const list = selected.length > 0 ? selected : activeMotorcycles.slice(0, 5);
    return [...list].sort((a, b) => {
      const orderA = FAMILY_ORDER.get(a.family) ?? 99;
      const orderB = FAMILY_ORDER.get(b.family) ?? 99;
      if (orderA !== orderB) return orderA - orderB;
      return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
    });
  }, [activeMotorcycles]);

  const salesInfo = useMemo<ComputedSalesInfo>(() => {
    const whatsappClean =
      formatWhatsappNumber(salesProfile.whatsappRaw) || DEFAULT_SALES_PROFILE.whatsappRaw;
    const phoneDisplay = formatPhoneDisplay(whatsappClean);
    const shortName = salesProfile.salesShortName.trim() || salesProfile.salesName.trim();
    return {
      ...salesProfile,
      phoneDisplay,
      phoneHref: `tel:+${whatsappClean}`,
      whatsappClean,
      defaultWhatsAppUrl: buildWhatsAppUrl(
        `Halo ${shortName}, saya ingin tanya ${promo.title} dan pricelist motor Honda.`,
        whatsappClean
      ),
      initials: getInitials(salesProfile.salesName),
    };
  }, [salesProfile, promo.title]);

  const buildSalesWhatsAppUrl = useCallback(
    (message?: string) => buildWhatsAppUrl(message, salesInfo.whatsappClean),
    [salesInfo.whatsappClean]
  );

  const triggerRevalidate = useCallback(async () => {
    try {
      await revalidateShowroomPaths();
    } catch {
      // Non-fatal: perubahan tetap sudah tersimpan di Supabase
    }
  }, []);

  const addMotorcycle = useCallback(
    async (input: UnitInput): Promise<Motorcycle> => {
      const supabase = createClient();
      const defaultSpec = resolveSpecProfile(input.category, input.variant);
      const maxSortOrder = motorcycles.reduce(
        (max, m) => Math.max(max, m.sortOrder ?? 0),
        0
      );

      const insertPayload = {
        name: input.name.trim(),
        series: input.category.trim() || 'Honda Lainnya',
        variant: input.variant.trim() || 'Standar',
        engine_cc: input.engineCc?.trim() || defaultSpec.displacement,
        fuel_tank: input.fuelTank?.trim() || defaultSpec.fuelCapacity,
        otr_price: Math.max(0, Math.round(Number(input.price) || 0)),
        dp_min: Math.max(0, Math.round(Number(input.dpMin) || 0)),
        installment_36x: Math.max(0, Math.round(Number(input.installment36) || 0)),
        image_url: input.image?.trim() || '',
        is_hero: Boolean(input.showInHero),
        is_active: input.isActive !== false,
        sort_order: input.sortOrder ?? maxSortOrder + 1,
      };

      const { data, error } = await supabase
        .from('motors')
        .insert(insertPayload)
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message || 'Gagal menambahkan unit motor ke database.');
      }

      const created = mapDbMotorToMotorcycle(data as DbMotor);
      setMotorcycles((prev) =>
        [...prev, created].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      );
      await triggerRevalidate();
      return created;
    },
    [motorcycles, triggerRevalidate]
  );

  const updateMotorcycle = useCallback(
    async (id: string, input: Partial<UnitInput>): Promise<void> => {
      const supabase = createClient();
      const updatePayload: Record<string, unknown> = {};

      if (input.name !== undefined) updatePayload.name = input.name.trim();
      if (input.category !== undefined) updatePayload.series = input.category.trim();
      if (input.variant !== undefined) updatePayload.variant = input.variant.trim();
      if (input.engineCc !== undefined) updatePayload.engine_cc = input.engineCc.trim();
      if (input.fuelTank !== undefined) updatePayload.fuel_tank = input.fuelTank.trim();
      if (input.price !== undefined) {
        updatePayload.otr_price = Math.max(0, Math.round(Number(input.price) || 0));
      }
      if (input.dpMin !== undefined) {
        updatePayload.dp_min = Math.max(0, Math.round(Number(input.dpMin) || 0));
      }
      if (input.installment36 !== undefined) {
        updatePayload.installment_36x = Math.max(0, Math.round(Number(input.installment36) || 0));
      }
      if (input.image !== undefined) updatePayload.image_url = input.image.trim();
      if (input.showInHero !== undefined) updatePayload.is_hero = Boolean(input.showInHero);
      if (input.isActive !== undefined) updatePayload.is_active = Boolean(input.isActive);
      if (input.sortOrder !== undefined) updatePayload.sort_order = Number(input.sortOrder) || 0;

      const { data, error } = await supabase
        .from('motors')
        .update(updatePayload)
        .eq('id', id)
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message || 'Gagal memperbarui unit motor.');
      }

      const updated = mapDbMotorToMotorcycle(data as DbMotor);
      setMotorcycles((prev) =>
        prev
          .map((m) => (m.id === id ? updated : m))
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      );
      await triggerRevalidate();
    },
    [triggerRevalidate]
  );

  const deleteMotorcycle = useCallback(
    async (id: string): Promise<void> => {
      const supabase = createClient();
      const { error } = await supabase.from('motors').delete().eq('id', id);

      if (error) {
        throw new Error(error.message || 'Gagal menghapus unit motor.');
      }

      setMotorcycles((prev) => prev.filter((m) => m.id !== id));
      await triggerRevalidate();
    },
    [triggerRevalidate]
  );

  const updatePromo = useCallback(
    async (nextPromo: PromoConfig): Promise<void> => {
      const supabase = createClient();
      const updatePayload: Record<string, unknown> = {
        title: nextPromo.title.trim(),
        subtitle: nextPromo.subtitle.trim(),
        highlights: [
          nextPromo.points[0]?.trim() || '',
          nextPromo.points[1]?.trim() || '',
          nextPromo.points[2]?.trim() || '',
        ],
      };

      if (nextPromo.endDate !== undefined) {
        updatePayload.end_date = nextPromo.endDate || null;
      }

      const { data, error } = await supabase
        .from('promos')
        .update(updatePayload)
        .eq('id', 1)
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message || 'Gagal menyimpan perubahan promo.');
      }

      setPromo(mapDbPromoToPromoConfig(data as DbPromo));
      await triggerRevalidate();
    },
    [triggerRevalidate]
  );

  const updateSalesProfile = useCallback(
    async (profile: Partial<SalesProfile>): Promise<void> => {
      const supabase = createClient();
      const merged: SalesProfile = { ...salesProfile, ...profile };

      const updatePayload = {
        sales_name: merged.salesName.trim(),
        sales_nickname: merged.salesShortName.trim(),
        whatsapp_number:
          formatWhatsappNumber(merged.whatsappRaw) || DEFAULT_SALES_PROFILE.whatsappRaw,
        dealer_name: merged.dealerName.trim(),
        address: merged.address.trim(),
        open_hours: merged.operationalHours.trim(),
        email: merged.email.trim(),
        avatar_url: merged.avatarUrl?.trim() || '',
        brochure_url: merged.brochureUrl?.trim() || '',
        instagram_url: merged.instagramUrl?.trim() || null,
        facebook_url: merged.facebookUrl?.trim() || null,
        tiktok_url: merged.tiktokUrl?.trim() || null,
        youtube_url: merged.youtubeUrl?.trim() || null,
      };

      const { data, error } = await supabase
        .from('site_settings')
        .update(updatePayload)
        .eq('id', 1)
        .select('*')
        .single();

      if (error || !data) {
        throw new Error(error?.message || 'Gagal menyimpan profil sales & pengaturan dealer.');
      }

      setSalesProfile(mapDbSettingsToSalesProfile(data as DbSiteSettings));
      await triggerRevalidate();
    },
    [salesProfile, triggerRevalidate]
  );

  const addLead = useCallback(async (lead: NewLeadInput): Promise<void> => {
    const validation = validateLeadInput({
      customerName: lead.customerName,
      phone: lead.phone,
      notes: lead.notes,
    });

    if (!validation.valid || !validation.sanitized) {
      throw new Error(validation.error || 'Data pemesanan tidak valid.');
    }

    const supabase = createClient();
    const insertPayload = {
      customer_name: validation.sanitized.customerName,
      phone: validation.sanitized.phone,
      interested_motor: lead.motorName.trim(),
      payment_type: lead.paymentType,
      region: lead.domicile.trim(),
      notes:
        validation.sanitized.notes || 'Pengajuan dari formulir website showroom.',
      status: 'Baru' as const,
    };

    // Tanpa .select() agar tetap aman pada RLS Supabase (anon boleh INSERT tanpa hak SELECT)
    const { error } = await supabase.from('leads').insert(insertPayload);

    if (error) {
      throw new Error(error.message || 'Gagal menyimpan data pemesanan ke database.');
    }
  }, []);

  const updateLeadStatus = useCallback(
    async (id: string, status: LeadStatus): Promise<void> => {
      const supabase = createClient();
      const { error } = await supabase
        .from('leads')
        .update({ status })
        .eq('id', id);

      if (error) {
        throw new Error(error.message || 'Gagal memperbarui status lead.');
      }

      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? { ...lead, status } : lead))
      );
    },
    []
  );

  const deleteLead = useCallback(async (id: string): Promise<void> => {
    const supabase = createClient();
    const { error } = await supabase.from('leads').delete().eq('id', id);

    if (error) {
      throw new Error(error.message || 'Gagal menghapus data lead.');
    }

    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  }, []);

  const refreshAdminData = useCallback(async (): Promise<void> => {
    const supabase = createClient();
    const [motorsRes, promoRes, settingsRes, leadsRes] = await Promise.all([
      supabase.from('motors').select('*').order('sort_order', { ascending: true }),
      supabase.from('promos').select('*').eq('id', 1).maybeSingle(),
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('leads').select('*').order('created_at', { ascending: false }),
    ]);

    if (Array.isArray(motorsRes.data)) {
      setMotorcycles((motorsRes.data as DbMotor[]).map(mapDbMotorToMotorcycle));
    }
    if (promoRes.data) {
      setPromo(mapDbPromoToPromoConfig(promoRes.data as DbPromo));
    }
    if (settingsRes.data) {
      setSalesProfile(mapDbSettingsToSalesProfile(settingsRes.data as DbSiteSettings));
    }
    if (Array.isArray(leadsRes.data)) {
      setLeads((leadsRes.data as DbLead[]).map(mapDbLeadToLeadItem));
    }
  }, []);

  const value = useMemo<ShowroomContextValue>(
    () => ({
      motorcycles,
      activeMotorcycles,
      heroMotorcycles,
      promo,
      salesProfile,
      salesInfo,
      leads,
      buildSalesWhatsAppUrl,
      addMotorcycle,
      updateMotorcycle,
      deleteMotorcycle,
      updatePromo,
      updateSalesProfile,
      addLead,
      updateLeadStatus,
      deleteLead,
      refreshAdminData,
    }),
    [
      motorcycles,
      activeMotorcycles,
      heroMotorcycles,
      promo,
      salesProfile,
      salesInfo,
      leads,
      buildSalesWhatsAppUrl,
      addMotorcycle,
      updateMotorcycle,
      deleteMotorcycle,
      updatePromo,
      updateSalesProfile,
      addLead,
      updateLeadStatus,
      deleteLead,
      refreshAdminData,
    ]
  );

  return <ShowroomContext.Provider value={value}>{children}</ShowroomContext.Provider>;
}

export function useShowroom() {
  const context = useContext(ShowroomContext);
  if (!context) {
    throw new Error('useShowroom must be used within a ShowroomProvider');
  }
  return context;
}
