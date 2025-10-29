import { bundles, lookbooks, products, reviews, variants } from './products';
import type { MockDatabase, UserProfile } from './types';

const defaultUsers: UserProfile[] = [
  {
    id: 'user-default',
    name: 'Invitée Puriva',
    wishlist: [],
    sizeProfile: undefined
  }
];

let users: UserProfile[] = [...defaultUsers];

export const mockDb: MockDatabase = {
  products,
  variants,
  bundles,
  lookbooks,
  reviews,
  users
};

export const resetMockDb = () => {
  mockDb.products = products;
  mockDb.variants = variants;
  mockDb.bundles = bundles;
  mockDb.lookbooks = lookbooks;
  mockDb.reviews = reviews;
  users = [...defaultUsers];
  mockDb.users = users;
};

export const setUsers = (next: UserProfile[]) => {
  mockDb.users = next;
  users = next;
};
