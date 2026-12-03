import { create } from 'zustand';


type SearchStore = {
  visible: boolean;
  toggle: () => void;
  hide: () => void;
};


export const useSearchStore = create<SearchStore>((set) => ({
  visible: false,

  toggle: () => set((s) => ({ visible: !s.visible })),
  hide: () => set(() => ({ visible: false })),
}));