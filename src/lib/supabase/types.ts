export interface DbMotor {
  id: string;
  name: string;
  series: string;
  variant: string;
  engine_cc: string | null;
  fuel_tank: string | null;
  otr_price: number | string;
  dp_min: number | string;
  installment_36x: number | string;
  image_url: string | null;
  is_hero: boolean;
  is_active: boolean;
  sort_order: number | null;
  created_at?: string;
  updated_at?: string;
}

export interface DbPromo {
  id: number;
  title: string;
  subtitle: string;
  highlights: unknown;
  end_date: string | null;
  updated_at?: string;
}

export interface DbSiteSettings {
  id: number;
  sales_name: string;
  sales_nickname: string;
  whatsapp_number: string;
  dealer_name: string;
  address: string | null;
  open_hours: string;
  email: string;
  avatar_url: string | null;
  brochure_url: string | null;
  instagram_url?: string | null;
  facebook_url?: string | null;
  tiktok_url?: string | null;
  youtube_url?: string | null;
  updated_at?: string;
}

export interface DbLead {
  id: string;
  customer_name: string;
  phone: string;
  interested_motor: string;
  payment_type: string;
  region: string;
  notes: string | null;
  status: 'Baru' | 'Dihubungi' | 'Closing';
  created_at: string;
}
