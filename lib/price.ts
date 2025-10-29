import type { Product } from '@/app/_mock/types';

export const getOmnibusBaseline = (product: Product): number => {
  return product.priceHistory.reduce((min, entry) => Math.min(min, entry.price), product.price);
};

export const formatCurrency = (value: number, locale = 'fr-BE', currency = 'EUR') =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0
  }).format(value);
