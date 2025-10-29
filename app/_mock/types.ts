import type { ImageSourcePropType } from 'react-native';

export type Product = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  specs: {
    composition: string;
    gsm: number;
    stitching: string;
    breathability: string;
    quickDry: string;
  };
  images: ImageSourcePropType[];
  motion: {
    frames: ImageSourcePropType[];
    alt: string;
  };
  colorways: Array<{ id: string; title: string; hex: string }>;
  price: number;
  priceHistory: Array<{ date: string; price: number }>;
  sizes: string[];
  stock: number;
  tags: string[];
  rating: number;
};

export type Variant = {
  id: string;
  productId: string;
  color: string;
  sizeEU: string;
  sku: string;
  stock: number;
};

export type Bundle = {
  id: string;
  title: string;
  items: string[];
  price: number;
};

export type Lookbook = {
  id: string;
  title: string;
  cover: ImageSourcePropType;
  items: Array<{
    productId: string;
    hotspot: { x: number; y: number };
    copy: string;
  }>;
};

export type Review = {
  id: string;
  productId: string;
  rating: number;
  text: string;
  author: string;
  date: string;
};

export type SizeProfile = {
  heightCm: number;
  bustCm: number;
  waistCm: number;
  hipsCm: number;
  compressionPref: 'light' | 'medium' | 'high';
};

export type UserProfile = {
  id: string;
  name: string;
  email?: string;
  wishlist: string[];
  sizeProfile?: SizeProfile;
};

export type MockDatabase = {
  products: Product[];
  variants: Variant[];
  bundles: Bundle[];
  lookbooks: Lookbook[];
  reviews: Review[];
  users: UserProfile[];
};
