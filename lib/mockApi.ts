import { mockDb, resetMockDb, setUsers } from '@/app/_mock/db';
import type { MockDatabase, Product, Review, UserProfile } from '@/app/_mock/types';

export type NetworkSettings = {
  latency: number;
  shouldError: boolean;
};

const settings: NetworkSettings = {
  latency: 420,
  shouldError: false
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  configure(next: Partial<NetworkSettings>) {
    Object.assign(settings, next);
  },
  async getCatalog(): Promise<Product[]> {
    await wait(settings.latency);
    if (settings.shouldError) {
      throw new Error('Mock network error');
    }
    return mockDb.products;
  },
  async getProduct(slug: string): Promise<Product> {
    await wait(settings.latency);
    const found = mockDb.products.find((product) => product.slug === slug);
    if (!found) {
      throw new Error('Product not found');
    }
    return found;
  },
  async getReviews(productId: string): Promise<Review[]> {
    await wait(settings.latency / 2);
    return mockDb.reviews.filter((review) => review.productId === productId);
  },
  async getDb(): Promise<MockDatabase> {
    await wait(settings.latency);
    return mockDb;
  },
  async saveProfile(profile: UserProfile) {
    await wait(settings.latency);
    const others = mockDb.users.filter((item) => item.id !== profile.id);
    setUsers([...others, profile]);
    return profile;
  },
  async reset() {
    await wait(100);
    resetMockDb();
  }
};
