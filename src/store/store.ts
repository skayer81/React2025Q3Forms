import { create } from 'zustand';

export interface UserData {
  id: string;
  name: string;
  age: number;
  email: string;
  gender: string;
  profilePicture: string | null;
  country: string;
  createdAt: Date;
}

interface UserStore {
  user: UserData | null;
  addUser: (user: UserData) => void;
}

export const useUserStore = create<UserStore>()((set) => ({
  user: null,
  addUser: (newUser: UserData) => set(() => ({ user: newUser })),
}));
