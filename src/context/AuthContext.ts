import React, { createContext } from 'react';
import type { User } from '@supabase/supabase-js';
import type { Profile } from "../types/user.ts";

type AuthContextType = {
  user: User | null;
  profile: Profile | null;
  setProfile:  React.Dispatch<React.SetStateAction<{
    created_at: string
    id: string
    name: string | null
  } | null>>
  loadingAuth: boolean;
  loadingProfile: boolean;
  isAuthenticated: boolean;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export default AuthContext;