'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function revalidateShowroomPaths() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: 'Unauthorized' };
  }

  revalidateTag('showroom-metadata', { expire: 0 });
  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/admin');
  return { ok: true };
}
