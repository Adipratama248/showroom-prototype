const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  'https://showroom-prototype-one.vercel.app';

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, '');
