export interface LoginPayload {
  email: string;
  password: string;
}

 
export interface LoginUser {
  id: string;
  email: string;
  password: string;
}

export interface AuthState {
  loading: boolean;
  user: LoginUser[] | null;
  error: string | null |undefined |unknown;
  isAuthenticated?:Boolean;
}






