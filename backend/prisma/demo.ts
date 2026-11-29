import { db } from '../src/db/client.js';
import { seedDemo } from '../src/mocks/demo.js';
try {
  await seedDemo();
  console.log(
    'Demo users: mari@hommik.example (admin), juri@hommik.example; password: Hommik-demo-2026!',
  );
} finally {
  await db.$disconnect();
}
