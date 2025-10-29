import { act } from '@testing-library/react-native';
import { useCartStore } from '@/lib/stores';
import type { Product } from '@/app/_mock/types';
import { createPlaceholderSource } from '@/lib/media';

const placeholderImage = createPlaceholderSource({
  background: '#111827',
  accent: '#8A7CFF',
  label: 'Test',
  tagline: 'Produit'
});

const product: Product = {
  id: 'p-test',
  title: 'Test',
  slug: 'test',
  category: 'Test',
  description: 'Test',
  specs: {
    composition: '',
    gsm: 0,
    stitching: '',
    breathability: '',
    quickDry: ''
  },
  images: [placeholderImage],
  motion: {
    frames: [placeholderImage],
    alt: 'Test motion'
  },
  colorways: [],
  price: 10,
  priceHistory: [],
  sizes: [],
  stock: 1,
  tags: [],
  rating: 0
};

describe('cart store', () => {
  it('adds and clears items', () => {
    act(() => {
      useCartStore.getState().clear();
      useCartStore.getState().add({ product, quantity: 1 });
    });
    expect(useCartStore.getState().items).toHaveLength(1);
    act(() => {
      useCartStore.getState().clear();
    });
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
