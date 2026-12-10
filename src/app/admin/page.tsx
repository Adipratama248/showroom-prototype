import React, { Suspense } from 'react';
import { connection } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { fetchAdminShowroomData } from '@/lib/supabase/queries';
import { ShowroomProvider } from '@/context/ShowroomContext';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';
import IdleLogoutGuard from '@/components/admin/IdleLogoutGuard';

interface AdminPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function AdminGate({ searchParams }: AdminPageProps) {
  await connection();
  const [supabase, resolvedSearchParams] = await Promise.all([
    createClient(),
    searchParams,
  ]);
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const { data: settingsRow } = await supabase
      .from('site_settings')
      .select('dealer_name')
      .eq('id', 1)
      .maybeSingle();

    const reasonParam = resolvedSearchParams.reason;
    const reason = Array.isArray(reasonParam) ? reasonParam[0] : reasonParam;

    return (
      <AdminLogin
        dealerName={settingsRow?.dealer_name || undefined}
        reason={reason}
      />
    );
  }

  const initialData = await fetchAdminShowroomData();

  return (
    <ShowroomProvider initialData={initialData}>
      <IdleLogoutGuard />
      <AdminDashboardClient userEmail={user.email ?? ''} />
    </ShowroomProvider>
  );
}

function AdminLoadingShell() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-10 h-10 rounded-xl bg-red-600 animate-pulse" />
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Memeriksa sesi admin...
        </p>
      </div>
    </div>
  );
}

export default function AdminPage({ searchParams }: AdminPageProps) {
  return (
    <Suspense fallback={<AdminLoadingShell />}>
      <AdminGate searchParams={searchParams} />
    </Suspense>
  );
}
