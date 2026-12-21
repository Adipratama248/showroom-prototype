import {
  DEFAULT_PROMO_CONFIG,
  DEFAULT_SALES_PROFILE,
  LeadItem,
  LeadStatus,
  MOTOR_FAMILIES,
  Motorcycle,
  PromoConfig,
  SalesProfile,
  formatRupiah,
  resolveSpecProfile,
} from '@/data/motorcycles';
import { DbLead, DbMotor, DbPromo, DbSiteSettings } from './types';
import { formatWhatsappNumber } from '@/lib/whatsapp';

function slugifySeries(text: string): string {
  return text
    .toLowerCase()
    .replace(/^honda\s+/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function findMotorFamilyBySeries(series: string) {
  const normalized = series.trim().toLowerCase();
  const slug = slugifySeries(series);
  return (
    MOTOR_FAMILIES.find(
      (f) =>
        f.name.toLowerCase() === normalized ||
        f.id.toLowerCase() === normalized ||
        f.id.toLowerCase() === slug
    ) ?? null
  );
}

export function mapDbMotorToMotorcycle(row: DbMotor): Motorcycle {
  const matchedFamily = findMotorFamilyBySeries(row.series || '');
  const baseSpec = resolveSpecProfile(row.series || '', row.variant || '');

  const price = Math.max(0, Math.round(Number(row.otr_price) || 0));
  const dpMin = Math.max(0, Math.round(Number(row.dp_min) || 0));
  const installment36 = Math.max(0, Math.round(Number(row.installment_36x) || 0));
  const category = row.series?.trim() || matchedFamily?.name || 'Honda Lainnya';
  const variant = row.variant?.trim() || 'Standar';
  const name = row.name?.trim() || `${category} ${variant}`;
  const rawImageUrl = row.image_url?.trim() || '';
  const image = rawImageUrl || matchedFamily?.image || '/images/motors/beat.jpg';

  return {
    id: row.id,
    name,
    family: matchedFamily?.id || slugifySeries(category) || 'custom',
    category,
    variant,
    tagline: matchedFamily?.tagline || `Pilihan unit ${category} resmi Honda Blitar`,
    price,
    priceFormatted: formatRupiah(price),
    dpMin,
    dpFormatted: formatRupiah(dpMin),
    installment36,
    installmentFormatted: `${formatRupiah(installment36)} /bln`,
    badge: 'Promo Akhir Tahun',
    image,
    rawImageUrl,
    description:
      matchedFamily?.description || `Unit resmi ${name} bergaransi Astra Honda Motor.`,
    spec: {
      ...baseSpec,
      displacement: row.engine_cc?.trim() || baseSpec.displacement,
      fuelCapacity: row.fuel_tank?.trim() || baseSpec.fuelCapacity,
    },
    sortOrder: Number.isFinite(Number(row.sort_order)) ? Number(row.sort_order) : 0,
    isActive: row.is_active !== false,
    showInHero: Boolean(row.is_hero),
  };
}

export function mapDbPromoToPromoConfig(row: DbPromo | null): PromoConfig {
  if (!row) return DEFAULT_PROMO_CONFIG;

  const rawHighlights = Array.isArray(row.highlights) ? row.highlights : [];
  const points: [string, string, string] = [
    String(rawHighlights[0] ?? DEFAULT_PROMO_CONFIG.points[0]),
    String(rawHighlights[1] ?? DEFAULT_PROMO_CONFIG.points[1]),
    String(rawHighlights[2] ?? DEFAULT_PROMO_CONFIG.points[2]),
  ];

  return {
    title: row.title?.trim() || DEFAULT_PROMO_CONFIG.title,
    subtitle: row.subtitle?.trim() || DEFAULT_PROMO_CONFIG.subtitle,
    points,
    endDate: row.end_date || DEFAULT_PROMO_CONFIG.endDate,
  };
}

export function mapDbSettingsToSalesProfile(row: DbSiteSettings | null): SalesProfile {
  if (!row) return DEFAULT_SALES_PROFILE;

  return {
    ...DEFAULT_SALES_PROFILE,
    dealerName: row.dealer_name?.trim() || DEFAULT_SALES_PROFILE.dealerName,
    salesName: row.sales_name?.trim() || DEFAULT_SALES_PROFILE.salesName,
    salesShortName: row.sales_nickname?.trim() || DEFAULT_SALES_PROFILE.salesShortName,
    whatsappRaw:
      formatWhatsappNumber(row.whatsapp_number ?? '') || DEFAULT_SALES_PROFILE.whatsappRaw,
    address: row.address?.trim() ?? '',
    operationalHours: row.open_hours?.trim() || DEFAULT_SALES_PROFILE.operationalHours,
    email: row.email?.trim() || DEFAULT_SALES_PROFILE.email,
    avatarUrl: row.avatar_url?.trim() || '',
    brochureUrl: row.brochure_url?.trim() || '',
    instagramUrl: row.instagram_url?.trim() || '',
    facebookUrl: row.facebook_url?.trim() || '',
    tiktokUrl: row.tiktok_url?.trim() || '',
    youtubeUrl: row.youtube_url?.trim() || '',
  };
}

export function formatLeadTimestamp(isoString: string): string {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta',
    }).format(date);
  } catch {
    return date.toLocaleString('id-ID');
  }
}

export function mapDbLeadToLeadItem(row: DbLead): LeadItem {
  const status: LeadStatus =
    row.status === 'Dihubungi' || row.status === 'Closing' ? row.status : 'Baru';
  const paymentType: 'Kredit' | 'Cash' =
    row.payment_type?.toLowerCase() === 'cash' ? 'Cash' : 'Kredit';

  return {
    id: row.id,
    customerName: row.customer_name || '-',
    phone: row.phone || '-',
    motorName: row.interested_motor || '-',
    paymentType,
    domicile: row.region || '-',
    notes: row.notes?.trim() || 'Pengajuan dari formulir website showroom.',
    status,
    createdAt: formatLeadTimestamp(row.created_at),
  };
}
