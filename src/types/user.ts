import type {Database} from "./database.ts";

export type SignUpUserData = {
  name: string;
  email: string;
  password: string;
}

export type SignInUserData = Omit<SignUpUserData, "name">

export type UserUpdates = {
  email?: string;
  password?: string;
  data?: {
    name?: string;
  };
};

export type Profile = Database['public']['Tables']['profiles']['Row'];
