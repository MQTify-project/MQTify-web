import { ref } from 'vue';
import { supabase } from '../lib/supabase';

const user = ref(null);
const authReady = ref(false);

export async function initAuth() {
  if (authReady.value) return user.value;
  const { data } = await supabase.auth.getSession();
  user.value = data.session?.user ?? null;
  authReady.value = true;

  supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user ?? null;
  });

  return user.value;
}

export function useAuth() {
  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    user.value = data.user;
    return data.user;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    user.value = null;
  };

  return { user, authReady, signIn, signOut };
}