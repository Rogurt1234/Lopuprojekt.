import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
export async function invalidateElectricityPlans() {
  const now = new Date();
  await databaseWrite(() =>
    db.devicePlan.updateMany({ where: { expiresAt: { gt: now } }, data: { expiresAt: now } }),
  );
}
