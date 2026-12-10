import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { cacheLife, cacheTag } from 'next/cache';
import { createClient } from './server';
import {
  mapDbLeadToLeadItem,
  mapDbMotorToMotorcycle,
  mapDbPromoToPromoConfig,
  mapDbSettingsToSalesProfile,
} from './mappers';
import { DbLead, DbMotor, DbPromo, DbSiteSettings } from './types';
import {
  DEFAULT_PROMO_CONFIG,
  DEFAULT_SALES_PROFILE,
  LeadItem,
  Motorcycle,
  PromoConfig,
  SalesProfile,
} from '@/data/motorcycles';

export interface ShowroomInitialData {
  motorcycles: Motorcycle[];
  promo: PromoConfig;
  salesProfile: SalesProfile;
  leads: LeadItem[];
}

export interface PublicSiteMetadata {
  salesProfile: SalesProfile;
  promo: PromoConfig;
  updatedAt?: string;
}

/**
 * Ambil data site_settings & promos secara publik (tanpa cookies) untuk metadata,
 * Open Graph image, dan JSON-LD dengan fallback aman bila Supabase gagal diakses.
 */
export async function fetchPublicMetadata(): Promise<PublicSiteMetadata> {
  'use cache';
  cacheLife('minutes');
  cacheTag('showroom-metadata');

  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      return {
        salesProfile: DEFAULT_SALES_PROFILE,
        promo: DEFAULT_PROMO_CONFIG,
      };
    }

    const supabase = createSupabaseClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const [settingsRes, promoRes] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('promos').select('*').eq('id', 1).maybeSingle(),
    ]);

    const settingsRow = settingsRes.data as DbSiteSettings | null;
    const promoRow = promoRes.data as DbPromo | null;

    return {
      salesProfile: settingsRow
        ? mapDbSettingsToSalesProfile(settingsRow)
        : DEFAULT_SALES_PROFILE,
      promo: promoRow ? mapDbPromoToPromoConfig(promoRow) : DEFAULT_PROMO_CONFIG,
      updatedAt: settingsRow?.updated_at || promoRow?.updated_at,
    };
  } catch {
    return {
      salesProfile: DEFAULT_SALES_PROFILE,
      promo: DEFAULT_PROMO_CONFIG,
    };
  }
}

export async function fetchPublicShowroomData(): Promise<ShowroomInitialData> {
  const supabase = await createClient();

  const [motorsRes, promoRes, settingsRes] = await Promise.all([
    supabase
      .from('motors')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true }),
    supabase.from('promos').select('*').eq('id', 1).maybeSingle(),
    supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
  ]);

  const motorcycles = Array.isArray(motorsRes.data)
    ? (motorsRes.data as DbMotor[]).map(mapDbMotorToMotorcycle)
    : [];

  const promo = promoRes.data
    ? mapDbPromoToPromoConfig(promoRes.data as DbPromo)
    : DEFAULT_PROMO_CONFIG;

  const salesProfile = settingsRes.data
    ? mapDbSettingsToSalesProfile(settingsRes.data as DbSiteSettings)
    : DEFAULT_SALES_PROFILE;

  return {
    motorcycles,
    promo,
    salesProfile,
    leads: [],
  };
}

export async function fetchAdminShowroomData(): Promise<ShowroomInitialData> {
  const supabase = await createClient();

  const [motorsRes, promoRes, settingsRes, leadsRes] = await Promise.all([
    supabase.from('motors').select('*').order('sort_order', { ascending: true }),
    supabase.from('promos').select('*').eq('id', 1).maybeSingle(),
    supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    supabase.from('leads').select('*').order('created_at', { ascending: false }),
  ]);

  const motorcycles = Array.isArray(motorsRes.data)
    ? (motorsRes.data as DbMotor[]).map(mapDbMotorToMotorcycle)
    : [];

  const promo = promoRes.data
    ? mapDbPromoToPromoConfig(promoRes.data as DbPromo)
    : DEFAULT_PROMO_CONFIG;

  const salesProfile = settingsRes.data
    ? mapDbSettingsToSalesProfile(settingsRes.data as DbSiteSettings)
    : DEFAULT_SALES_PROFILE;

  const leads = Array.isArray(leadsRes.data)
    ? (leadsRes.data as DbLead[]).map(mapDbLeadToLeadItem)
    : [];

  return {
    motorcycles,
    promo,
    salesProfile,
    leads,
  };
}
