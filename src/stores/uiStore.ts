import { create } from 'zustand';

interface UiState {
  basketOpen: boolean;
  checkoutOpen: boolean;
  searchOpen: boolean;
  quickViewId: string | null;
  toast: string | null;
  openBasket: () => void;
  closeBasket: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  setSearch: (open: boolean) => void;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  showToast: (msg: string) => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useUiStore = create<UiState>((set) => ({
  basketOpen: false,
  checkoutOpen: false,
  searchOpen: false,
  quickViewId: null,
  toast: null,
  openBasket: () => set({ basketOpen: true }),
  closeBasket: () => set({ basketOpen: false }),
  openCheckout: () => set({ checkoutOpen: true, basketOpen: false }),
  closeCheckout: () => set({ checkoutOpen: false }),
  setSearch: (open) => set({ searchOpen: open }),
  openQuickView: (id) => set({ quickViewId: id, searchOpen: false }),
  closeQuickView: () => set({ quickViewId: null }),
  showToast: (msg) => {
    clearTimeout(toastTimer);
    set({ toast: msg });
    toastTimer = setTimeout(() => set({ toast: null }), 2600);
  },
}));
