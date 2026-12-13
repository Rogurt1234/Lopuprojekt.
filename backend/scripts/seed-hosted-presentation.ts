import bcrypt from 'bcryptjs';
import { db } from '../src/db/client.js';
import snapshot from '../src/mocks/data/presentation.json' with { type: 'json' };
import { presentationAccount } from '../src/mocks/presentation-identity.js';

if (process.env.HOMMIK_PUBLIC_PRESENTATION !== 'true' || process.env.NODE_ENV !== 'production' ||
    new URL(process.env.DATABASE_URL!).pathname !== '/hommik_presentation')
  throw new Error('This seed requires a dedicated hosted presentation database.');
try {
  const { email, displayName, password } = presentationAccount;
  const passwordHash = await bcrypt.hash(password, 10);
  const data = {
    payload: snapshot, fetchedAt: new Date(), expiresAt: new Date('2100-01-01T00:00:00Z'),
    origin: 'fixture',
  };
  await db.$transaction([
    db.user.upsert({
      where: { email },
      create: {
        email, displayName, passwordHash, emailVerified: true, role: 'user',
        onboardingStatus: 'completed', onboardingCompletedAt: new Date(),
      },
      update: { passwordHash, role: 'user', emailVerified: true },
    }),
    db.apiCache.upsert({
      where: { key: 'school:presentation' },
      create: { key: 'school:presentation', ...data }, update: data,
    }),
    db.apiCache.upsert({
      where: { key: 'system:fixtures' },
      create: { key: 'system:fixtures', ...data, payload: { mode: 'school presentation' } },
      update: { ...data, payload: { mode: 'school presentation' } },
    }),
  ]);
} finally {
  await db.$disconnect();
}
