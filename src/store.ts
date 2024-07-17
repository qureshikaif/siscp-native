import {create} from 'zustand';

type User = {
  token: string;
  user: {
    id: number;
    full_name: string;
    email: string;
    password: string;
  };
};

type Store = {
  role: string | null;
  setRole: (role: string) => void;
  setOtp: (otp: string) => void;
  isAuthenticated: boolean;
  setAuthenticated: (isAuthenticated: boolean) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  otp: string | null;
};

export const useStore = create<Store>(set => ({
  role: null,
  isAuthenticated: false,
  user: null,
  otp: null,
  setRole: role => set(() => ({role})),
  setOtp: otp => set(() => ({otp})),
  setAuthenticated: isAuthenticated => set(() => ({isAuthenticated})),
  setUser: user => set(() => ({user})),
}));
