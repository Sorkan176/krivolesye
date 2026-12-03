import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.ts';
import AuthContext from './AuthContext.ts';
import type { ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import type { Profile } from "../types/user.ts";
import { loadProfile } from "../api/profile.ts";
import { getSession } from "../api/auth.ts";


function AuthProvider({ children }: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);
  const [loadingProfile, setLoadingProfile] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;

    async function initializeAuth() {
      try {
        const session = await getSession();

        if (mounted) {
          setUser(session?.user ?? null);
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
      } finally {
        if (mounted) {
          setLoadingAuth(false);
        }
      }
    }

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoadingAuth(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);


  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoadingProfile(false);
      return;
    }

    let cancelled = false;

    async function fetchProfile(): Promise<void> {
      setLoadingProfile(true);

      try {
        if (!user) {
          throw new Error('User is not authenticated');
        }
        const data = await loadProfile(user.id);

        if (!cancelled) {
          setProfile(data);
        }
      } catch (error: unknown) {
        console.error('Profile loading error:', error);

        if (!cancelled) {
          setProfile(null);
        }
      } finally {
        if (!cancelled) {
          setLoadingProfile(false);
        }
      }
    }

    fetchProfile();

    return () => {
      cancelled = true;
    };
  }, [user]);

  const value = {
    user,
    profile,
    setProfile,
    loadingAuth,
    loadingProfile,

    isAuthenticated: user !== null,
  };

  return (
    <AuthContext value={value}>
      {children}
    </AuthContext>
  );
}

export default AuthProvider;