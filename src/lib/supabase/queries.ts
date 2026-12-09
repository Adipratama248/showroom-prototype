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
