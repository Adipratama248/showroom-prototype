export const LEAD_COOLDOWN_KEY = 'showroom_lead_last_submit';
export const LEAD_COOLDOWN_MS = 45 * 1000; // 45 detik
export const LEAD_NAME_MIN = 2;
export const LEAD_NAME_MAX = 100;
export const LEAD_PHONE_MIN_DIGITS = 9;
export const LEAD_PHONE_MAX_DIGITS = 15;
export const LEAD_NOTES_MAX = 500;

export interface LeadValidationInput {
  customerName: string;
  phone: string;
  notes?: string;
}

export interface LeadValidationResult {
  valid: boolean;
  error?: string;
  sanitized?: {
    customerName: string;
    phone: string;
    notes: string;
  };
}

export function validateLeadInput(input: LeadValidationInput): LeadValidationResult {
  const customerName = (input.customerName || '').trim();
  if (customerName.length < LEAD_NAME_MIN || customerName.length > LEAD_NAME_MAX) {
    return {
      valid: false,
      error: `Nama lengkap wajib diisi (${LEAD_NAME_MIN}–${LEAD_NAME_MAX} karakter).`,
    };
  }

  const rawPhone = (input.phone || '').trim();
  const phoneDigits = rawPhone.replace(/\D/g, '');
  if (
    phoneDigits.length < LEAD_PHONE_MIN_DIGITS ||
    phoneDigits.length > LEAD_PHONE_MAX_DIGITS
  ) {
    return {
      valid: false,
      error: `Nomor WhatsApp/HP wajib berisi ${LEAD_PHONE_MIN_DIGITS}–${LEAD_PHONE_MAX_DIGITS} digit angka yang valid.`,
    };
  }

  const notes = (input.notes || '').trim();
  if (notes.length > LEAD_NOTES_MAX) {
    return {
      valid: false,
      error: `Catatan atau pesan maksimal ${LEAD_NOTES_MAX} karakter.`,
    };
  }

  return {
    valid: true,
    sanitized: {
      customerName,
      phone: rawPhone,
      notes,
    },
  };
}

export function getLeadCooldownRemainingSeconds(now = Date.now()): number {
  try {
    const raw = window.localStorage.getItem(LEAD_COOLDOWN_KEY);
    if (!raw) return 0;
    const lastSubmit = Number(raw);
    if (!Number.isFinite(lastSubmit) || lastSubmit <= 0) return 0;
    const elapsed = now - lastSubmit;
    if (elapsed < 0 || elapsed >= LEAD_COOLDOWN_MS) return 0;
    return Math.ceil((LEAD_COOLDOWN_MS - elapsed) / 1000);
  } catch {
    return 0;
  }
}

export function recordLeadSubmission(now = Date.now()): void {
  try {
    window.localStorage.setItem(LEAD_COOLDOWN_KEY, String(now));
  } catch {
    // Abaikan error storage (mis. private mode)
  }
}
