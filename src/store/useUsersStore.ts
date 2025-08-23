import { create } from 'zustand';

export interface UserData {
  name: string;
  age: number;
  email: string;
  password: string;
  gender: string;
  picture: File;
  country: string;
  // createdAt: Date;
}

interface UserStore {
  user: UserData | null;
  addUser: (user: UserData) => void;
}

export const useUsersStore = create<UserStore>()((set) => ({
  user: null,
  addUser: (newUser: UserData) => set(() => ({ user: newUser })),
}));
