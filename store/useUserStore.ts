import { create } from 'zustand';
import { User } from '../sqlite/db/users/user';

interface UserStore {
    selectedUser: User | null;
    setSelectedUser: (user: User) => void;
    clearSelectedUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
    selectedUser: null,
    setSelectedUser: (user) => set({ selectedUser: user }),
    clearSelectedUser: () => set({ selectedUser: null }),
}));
