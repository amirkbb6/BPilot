import { formatCurrency, getOmnibusBaseline } from '@/lib/price';
import type { Product } from '@/app/_mock/types';
import { createPlaceholderSource } from '@/lib/media';

const placeholder = createPlaceholderSource({
  background: '#050B18',
  accent: '#12F7D6',
  label: 'Test',
  tagline: 'Prix'
});

const sample: Product = {
  id: 'p-test',
  title: 'Test',
  slug: 'test',
  category: 'Test',
  description: 'Test product',
  specs: {
    composition: '',
    gsm: 0,
    stitching: '',
    breathability: '',
    quickDry: ''
  },
  images: [placeholder],
  motion: {
    frames: [placeholder],
    alt: 'Test motion'
  },
  colorways: [],
  price: 100,
  priceHistory: [
    { date: '2024-01-01', price: 120 },
    { date: '2024-02-01', price: 90 }
  ],
  sizes: [],
  stock: 0,
  tags: [],
  rating: 0
};

describe('price helpers', () => {
  it('computes omnibus baseline', () => {
    expect(getOmnibusBaseline(sample)).toBe(90);
  });
  it('formats currency', () => {
    expect(formatCurrency(99, 'fr-BE')).toContain('€');
  });
});
