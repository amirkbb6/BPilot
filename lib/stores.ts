import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, UserProfile } from '@/app/_mock/types';
import { mockApi } from './mockApi';

export type ThemePreference = 'light' | 'dark' | 'system';

export const useSettingsStore = create<{
  theme: ThemePreference;
  locale: 'fr-BE' | 'en';
  dev: { shouldError: boolean; latency: number };
  setTheme: (theme: ThemePreference) => void;
  setLocale: (locale: 'fr-BE' | 'en') => void;
  setDevSettings: (settings: Partial<{ shouldError: boolean; latency: number }>) => void;
}>(
  persist(
    (set) => ({
      theme: 'system',
      locale: 'fr-BE',
      dev: { shouldError: false, latency: 420 },
      setTheme: (theme) => set({ theme }),
      setLocale: (locale) => set({ locale }),
      setDevSettings: (settings) =>
        set((state) => ({
          dev: { ...state.dev, ...settings }
        }))
    }),
    {
      name: 'settings-store',
      getStorage: () => AsyncStorage
    }
  )
);

export const useOnboardingStore = create<{
  completed: boolean;
  complete: () => Promise<void>;
  reset: () => Promise<void>;
}>(() => ({
  completed: false,
  complete: async () => {
    await SecureStore.setItemAsync('onboardingComplete', 'true');
    useOnboardingStore.setState({ completed: true });
  },
  reset: async () => {
    await SecureStore.deleteItemAsync('onboardingComplete');
    useOnboardingStore.setState({ completed: false });
  }
}));

export const hydrateOnboarding = async () => {
  const value = await SecureStore.getItemAsync('onboardingComplete');
  if (value) {
    useOnboardingStore.setState({ completed: true });
  }
};

export type CartItem = {
  product: Product;
  variantId?: string;
  quantity: number;
};

export const useCartStore = create<{
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string) => void;
  clear: () => void;
}>(
  persist(
    (set, get) => ({
      items: [],
      add: (item) => {
        const existing = get().items.find((cartItem) => cartItem.product.id === item.product.id);
        if (existing) {
          set({
            items: get().items.map((cartItem) =>
              cartItem.product.id === item.product.id
                ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                : cartItem
            )
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },
      remove: (productId) => set({ items: get().items.filter((item) => item.product.id !== productId) }),
      clear: () => set({ items: [] })
    }),
    {
      name: 'cart-store',
      getStorage: () => AsyncStorage
    }
  )
);

export const useProfileStore = create<{
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => Promise<void>;
  toggleWishlist: (productId: string) => Promise<void>;
}>(
  persist(
    (set, get) => ({
      profile: null,
      setProfile: async (profile) => {
        await mockApi.saveProfile(profile);
        set({ profile });
      },
      toggleWishlist: async (productId) => {
        const current = get().profile ?? {
          id: 'user-default',
          name: 'Invitée Puriva',
          wishlist: []
        };
        const exists = current.wishlist.includes(productId);
        const next = {
          ...current,
          wishlist: exists
            ? current.wishlist.filter((id) => id !== productId)
            : [...current.wishlist, productId]
        };
        await mockApi.saveProfile(next);
        set({ profile: next });
      }
    }),
    {
      name: 'profile-store',
      getStorage: () => AsyncStorage
    }
  )
);
