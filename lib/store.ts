// lib/store.ts
import { create } from "zustand";

interface BlogStore {
  selectedCategory: string | null;
  setCategory: (cat: string | null) => void;
}

export const useBlogStore = create<BlogStore>((set) => ({
  selectedCategory: null,
  setCategory: (cat) => set({ selectedCategory: cat }),
}));
