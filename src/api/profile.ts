import { supabase } from '../lib/supabase';

export async function updateProfileName({ userId, name }: { userId: string; name: string }) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ name: name.trim() })
    .eq('id', userId)
    .select('id, name, created_at')
    .single();

  if (error) throw error;

  return data;
}

export async function loadProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, name, created_at')
    .eq('id', userId)
    .single();

  if (error) throw error;

  return data;
}