import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { emailSchema } from '../src/validation.js';
const email = emailSchema.parse(process.argv[2]);
try {
  if (!config.ADMIN_EMAILS.includes(email))
    throw new Error('The address must be explicitly allowed in ADMIN_EMAILS');
  const user = await db.user.findUniqueOrThrow({ where: { email } });
  if (!user.emailVerified)
    throw new Error('Verify ownership using the SMTP email flow before granting administration');
  await db.user.update({ where: { id: user.id }, data: { role: 'admin' } });
  await db.session.deleteMany({ where: { userId: user.id } });
  console.log('Administrator granted; sign in again using the verified account.');
} finally {
  await db.$disconnect();
}
