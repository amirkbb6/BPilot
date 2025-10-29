import { productMedia, lookbookMedia } from '@/lib/media';
import type { Product, Variant, Review, Bundle, Lookbook } from './types';

export const products: Product[] = [
  {
    id: 'p-aurora-set',
    title: 'Aurora Flow Set',
    slug: 'aurora-flow-set',
    category: 'Sets',
    description:
      'Set premium seconde peau comprenant brassière et legging avec compression intelligente.',
    specs: {
      composition: '72% polyamide recyclé, 28% élasthanne',
      gsm: 210,
      stitching: 'Flatlock sans frottement',
      breathability: 'Aerated mesh zones',
      quickDry: 'Séchage rapide 30 min'
    },
    images: productMedia.aurora,
    motion: {
      frames: productMedia.aurora,
      alt: 'Aurora Flow Set en mouvement'
    },
    colorways: [
      { id: 'aurora-lavande', title: 'Lavande solaire', hex: '#B4A7FF' },
      { id: 'aurora-onyx', title: 'Onyx profond', hex: '#0F172A' }
    ],
    price: 149,
    priceHistory: [
      { date: '2024-05-01', price: 169 },
      { date: '2024-06-01', price: 159 },
      { date: '2024-07-01', price: 149 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 42,
    tags: ['New', 'Capsule'],
    rating: 4.8
  },
  {
    id: 'p-sculpt-bra',
    title: 'Sculpt Bra Airlift',
    slug: 'sculpt-bra-airlift',
    category: 'Brassières',
    description:
      'Brassière maintien élevé avec support ajustable et bonnets thermoformés respirants.',
    specs: {
      composition: '68% polyester recyclé, 32% élasthanne',
      gsm: 190,
      stitching: 'Bonded seams',
      breathability: 'Mesh targeted',
      quickDry: 'Anti-humidité 20 min'
    },
    images: productMedia.sculpt,
    motion: {
      frames: productMedia.sculpt,
      alt: 'Sculpt Bra Airlift en mouvement'
    },
    colorways: [
      { id: 'sculpt-merlot', title: 'Merlot', hex: '#6C244C' },
      { id: 'sculpt-foam', title: 'Brume nacrée', hex: '#F8F6FF' }
    ],
    price: 79,
    priceHistory: [
      { date: '2024-04-01', price: 89 },
      { date: '2024-05-15', price: 79 }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 64,
    tags: ['Bestseller'],
    rating: 4.6
  },
  {
    id: 'p-lunar-tight',
    title: 'Lunar Sculpt Tight',
    slug: 'lunar-sculpt-tight',
    category: 'Leggings',
    description:
      'Legging squat-proof avec compression progressive et taille galbante.',
    specs: {
      composition: '74% nylon recyclé, 26% lycra',
      gsm: 230,
      stitching: 'Seamless contour',
      breathability: 'Laser micro-perforations',
      quickDry: 'Traitement hydrophobe'
    },
    images: productMedia.lunar,
    motion: {
      frames: productMedia.lunar,
      alt: 'Lunar Sculpt Tight en mouvement'
    },
    colorways: [
      { id: 'lunar-celestial', title: 'Bleu céleste', hex: '#4F6FFF' },
      { id: 'lunar-ember', title: 'Ember rose', hex: '#FF6F91' }
    ],
    price: 109,
    priceHistory: [
      { date: '2024-02-01', price: 129 },
      { date: '2024-05-01', price: 119 },
      { date: '2024-07-01', price: 109 }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 30,
    tags: ['Price-Drop'],
    rating: 4.9
  }
];

export const variants: Variant[] = [
  { id: 'v-aurora-xs-lavande', productId: 'p-aurora-set', color: 'Lavande solaire', sizeEU: 'XS', sku: 'PUR-AUR-XS-LAV', stock: 5 },
  { id: 'v-aurora-s-lavande', productId: 'p-aurora-set', color: 'Lavande solaire', sizeEU: 'S', sku: 'PUR-AUR-S-LAV', stock: 10 },
  { id: 'v-aurora-m-onyx', productId: 'p-aurora-set', color: 'Onyx profond', sizeEU: 'M', sku: 'PUR-AUR-M-ONX', stock: 4 },
  { id: 'v-sculpt-s-merlot', productId: 'p-sculpt-bra', color: 'Merlot', sizeEU: 'S', sku: 'PUR-SCU-S-MER', stock: 12 },
  { id: 'v-lunar-m-ember', productId: 'p-lunar-tight', color: 'Ember rose', sizeEU: 'M', sku: 'PUR-LUN-M-EMB', stock: 8 }
];

export const bundles: Bundle[] = [
  {
    id: 'bundle-evening-flow',
    title: 'Capsule Evening Flow',
    items: ['p-aurora-set', 'p-sculpt-bra'],
    price: 209
  }
];

export const lookbooks: Lookbook[] = [
  {
    id: 'lk-city-dawn',
    title: 'City Dawn',
    cover: lookbookMedia.city,
    items: [
      {
        productId: 'p-aurora-set',
        hotspot: { x: 0.6, y: 0.4 },
        copy: 'Sculpture fluide pour salutation au soleil sur rooftops.'
      },
      {
        productId: 'p-lunar-tight',
        hotspot: { x: 0.3, y: 0.7 },
        copy: 'Compression ciblée pour équilibre danse-pilates.'
      }
    ]
  }
];

export const reviews: Review[] = [
  {
    id: 'r-001',
    productId: 'p-aurora-set',
    rating: 5,
    text: 'Matière incroyable, maintien parfait pendant mes flows puissants.',
    author: 'Noémie',
    date: '2024-07-12'
  },
  {
    id: 'r-002',
    productId: 'p-lunar-tight',
    rating: 4,
    text: 'Ne bouge pas en inversions, couleur magnifique.',
    author: 'Clara',
    date: '2024-06-28'
  }
];
