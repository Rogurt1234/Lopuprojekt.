import { db } from '../src/db/client.js';
import { seedDemo } from '../src/mocks/demo.js';
try {
  await seedDemo({ refresh: true });
  console.log(
    'Demo users: mari@hommik.example, juri@hommik.example, liis@hommik.example, kati@hommik.example, admin@hommik.example (site admin + org owner); password: Hommik-demo-2026!',
  );
} finally {
  await db.$disconnect();
}
