import { resetMockDb } from './db';

(async () => {
  await resetMockDb();
  console.log('Mock database reset.');
})();
