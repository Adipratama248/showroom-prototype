'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function revalidateShowroomPaths() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: 'Unauthorized' };
  }

  revalidatePath('/');
  revalidatePath('/admin');
  return { ok: true };
}
