import { DateTime } from 'luxon';
import { demoCatalogueSchema } from '../api/demo-types.js';
import { writeCache } from '../services/cache.js';
import fixture from './data/v28-demo-catalog.json' with { type: 'json' };
import { assertFrontendDemo } from './demo-guard.js';
export async function seedDemoPreview(
  userId: string,
  kind: 'family' | 'single' | 'organization-admin',
  deviceId: string | null,
  organization: { id: string; name: string; role: 'owner'; screenIds: string[] } | null,
  now: DateTime,
) {
  assertFrontendDemo();
  const response = demoCatalogueSchema.parse(structuredClone(fixture.response));
  response.profile = { userId, kind };
  response.updatedAt = now.toUTC().toISO()!;
  response.source.observedAt = response.updatedAt;
  for (const item of response.items) {
    switch (item.id) {
      case 'solar.setup':
        if (!deviceId || kind !== 'family') {
          item.data.setup = null;
          item.data.hourly = [];
        } else
          item.data.hourly = item.data.hourly.map((hour) => ({
            ...hour,
            from: now.startOf('day').plus({ hours: 10 }).toISO()!,
            to: now.startOf('day').plus({ hours: 11 }).toISO()!,
          }));
        break;
      case 'loan':
        if (!deviceId || kind !== 'family') {
          item.data.loan = null;
          item.data.monthlyPayment = null;
        } else if (item.data.loan) item.data.loan.resetDate = now.plus({ days: 45 }).toISODate()!;
        break;
      case 'photos':
        item.data.items = item.data.items.map((image) => ({
          ...image,
          id: 'demo-photo-' + userId,
        }));
        break;
      case 'support.tickets':
        item.data.items = item.data.items.map((ticket) => ({
          ...ticket,
          id: 'demo-ticket-' + userId,
          createdAt: now.minus({ days: 2 }).toUTC().toISO()!,
          updatedAt: now.minus({ days: 1 }).toUTC().toISO()!,
          messages: ticket.messages.map((message, index) => ({
            ...message,
            id: `demo-message-${userId}-${index}`,
            createdAt: now
              .minus({ days: 2 - index })
              .toUTC()
              .toISO()!,
          })),
        }));
        break;
      case 'support.rma':
        item.data.items = deviceId
          ? item.data.items.map((rma) => ({
              ...rma,
              id: 'demo-rma-' + userId,
              deviceId,
              createdAt: now.minus({ days: 3 }).toUTC().toISO()!,
              updatedAt: now.minus({ days: 1 }).toUTC().toISO()!,
            }))
          : [];
        break;
      case 'referrals':
        item.data.code = 'DEMO-' + userId.toUpperCase();
        break;
      case 'billing.subscription':
        item.data.nextBillingAt = now.plus({ months: 1 }).toUTC().toISO()!;
        break;
      case 'organization.management':
        item.data.organization = organization;
        break;
      case 'parcels.tracking':
        item.data.items = item.data.items.map((parcel, index) => ({
          ...parcel,
          id: `demo-parcel-${userId}-${parcel.status}`,
          updatedAt: now.minus({ hours: index }).toUTC().toISO()!,
        }));
        break;
    }
  }
  await writeCache(
    'demo:catalog:' + userId,
    demoCatalogueSchema.parse(response),
    365 * 86400000,
    'fixture',
  );
}
