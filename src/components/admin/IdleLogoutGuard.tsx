'use client';

import { useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';

export const ADMIN_LAST_ACTIVITY_KEY = 'showroom_admin_last_activity';
export const ADMIN_IDLE_TIMEOUT_MS = 15 * 60 * 1000; // 15 menit (900.000 ms)
const IDLE_CHECK_INTERVAL_MS = 30 * 1000; // cek tiap 30 detik
const ACTIVITY_THROTTLE_MS = 5 * 1000; // throttle update localStorage tiap 5 detik

function readLastActivity(): number | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_LAST_ACTIVITY_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function recordAdminActivity(timestamp = Date.now()): void {
  try {
    window.localStorage.setItem(ADMIN_LAST_ACTIVITY_KEY, String(timestamp));
  } catch {
    // Abaikan error storage (mis. private mode dengan kuota terbatas)
  }
}

export function clearAdminActivity(): void {
  try {
    window.localStorage.removeItem(ADMIN_LAST_ACTIVITY_KEY);
  } catch {
    // Abaikan error storage
  }
}

/**
 * Guard auto-logout khusus halaman /admin ketika user sudah login.
 * Memantau aktivitas user dan otomatis logout setelah 15 menit tidak ada aktivitas.
 */
export default function IdleLogoutGuard() {
  const isLoggingOutRef = useRef(false);
  const lastWriteAtRef = useRef(0);

  useEffect(() => {
    const triggerIdleLogout = async () => {
      if (isLoggingOutRef.current) return;
      isLoggingOutRef.current = true;

      clearAdminActivity();

      const supabase = createClient();
      try {
        await supabase.auth.signOut();
      } catch {
        try {
          await supabase.auth.signOut({ scope: 'local' });
        } catch {
          // Lanjut redirect ke halaman login
        }
      }

      window.location.replace('/admin?reason=idle');
    };

    const checkIdle = (): boolean => {
      if (isLoggingOutRef.current) return true;
      const lastActivity = readLastActivity();
      if (lastActivity === null) {
        const now = Date.now();
        recordAdminActivity(now);
        lastWriteAtRef.current = now;
        return false;
      }

      if (Date.now() - lastActivity > ADMIN_IDLE_TIMEOUT_MS) {
        void triggerIdleLogout();
        return true;
      }

      return false;
    };

    const handleActivity = () => {
      if (isLoggingOutRef.current) return;
      const now = Date.now();
      if (now - lastWriteAtRef.current < ACTIVITY_THROTTLE_MS) return;

      // Pastikan belum melewati batas idle sebelum mencatat aktivitas baru
      const lastActivity = readLastActivity();
      if (lastActivity !== null && now - lastActivity > ADMIN_IDLE_TIMEOUT_MS) {
        void triggerIdleLogout();
        return;
      }

      recordAdminActivity(now);
      lastWriteAtRef.current = now;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      // Cek batas idle terlebih dahulu saat tab kembali aktif
      const isExpired = checkIdle();
      if (!isExpired) {
        const now = Date.now();
        recordAdminActivity(now);
        lastWriteAtRef.current = now;
      }
    };

    // Cek awal saat komponen terpasang (mis. tab baru dibuka kembali setelah >15 menit)
    const expiredOnMount = checkIdle();
    if (expiredOnMount) return;

    const passiveEvents: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'scroll',
      'touchstart',
    ];

    passiveEvents.forEach((eventName) => {
      window.addEventListener(eventName, handleActivity, { passive: true });
    });
    window.addEventListener('keydown', handleActivity);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const intervalId = window.setInterval(checkIdle, IDLE_CHECK_INTERVAL_MS);

    return () => {
      passiveEvents.forEach((eventName) => {
        window.removeEventListener(eventName, handleActivity);
      });
      window.removeEventListener('keydown', handleActivity);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.clearInterval(intervalId);
    };
  }, []);

  return null;
}
