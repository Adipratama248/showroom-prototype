import React, { Suspense } from 'react';
import { connection } from 'next/server';
import { fetchPublicShowroomData } from '@/lib/supabase/queries';
import { ShowroomProvider } from '@/context/ShowroomContext';
import ShowroomClientHome from '@/components/ShowroomClientHome';

async function LiveShowroomContent() {
  await connection();
  const initialData = await fetchPublicShowroomData();

  return (
    <ShowroomProvider initialData={initialData}>
      <ShowroomClientHome />
    </ShowroomProvider>
  );
}

function ShowroomLoadingShell() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-950 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-10 h-10 rounded-xl bg-red-600 animate-pulse" />
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
          Memuat katalog resmi Honda...
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<ShowroomLoadingShell />}>
      <LiveShowroomContent />
    </Suspense>
  );
}
