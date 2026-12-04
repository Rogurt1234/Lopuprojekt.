import { z } from 'zod';
const o = z.strictObject;
const text = z.string().min(1).max(1000);
const instant = z.iso.datetime({ offset: true });
export const demoParcelStatusSchema = z.enum([
  'created',
  'in_transit',
  'out_for_delivery',
  'ready_for_pickup',
  'delivered',
  'returned',
  'exception',
  'unknown',
]);
const money = o({
  amount: z.number(),
  currency: z.literal('EUR'),
  unit: z.literal('EUR'),
  incVat: z.boolean().nullable(),
});
const preview = <Id extends string, Shape extends z.ZodRawShape>(id: Id, shape: Shape) =>
  o({
    id: z.literal(id),
    preview: z.literal(true),
    actionable: z.literal(false),
    unavailableReason: z.literal('NOT_IMPLEMENTED'),
    data: o(shape),
  });
export const demoModuleSchema = z.discriminatedUnion('id', [
  preview('solar.setup', {
    setup: o({
      capacityKwp: z.number().positive(),
      tiltDegrees: z.number().min(0).max(90),
      azimuthDegrees: z.number().min(0).max(360),
      lat: z.number().min(-90).max(90),
      lon: z.number().min(-180).max(180),
    }).nullable(),
    hourly: z.array(
      o({
        from: instant,
        to: instant,
        productionKwh: z.number().nonnegative(),
        suggestion: z.enum(['use', 'store', 'sell']),
      }),
    ),
  }),
  preview('loan', {
    loan: o({
      balance: money,
      marginPercent: z.number(),
      referenceEuriborPercent: z.number(),
      euriborTenorMonths: z.union([z.literal(3), z.literal(6), z.literal(12)]),
      remainingMonths: z.number().int().positive(),
      resetDate: z.iso.date(),
    }).nullable(),
    monthlyPayment: money.nullable(),
  }),
  preview('photos', {
    items: z
      .array(
        o({
          id: text,
          title: text,
          width: z.number().int().positive(),
          height: z.number().int().positive(),
          mimeType: z.literal('image/webp'),
          dataUrl: z
            .string()
            .max(50000)
            .regex(/^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/),
        }),
      )
      .max(10),
  }),
  preview('support.tickets', {
    items: z.array(
      o({
        id: text,
        subject: text,
        status: z.enum(['open', 'waiting_customer', 'resolved']),
        createdAt: instant,
        updatedAt: instant,
        messages: z.array(
          o({ id: text, author: z.enum(['customer', 'support']), text, createdAt: instant }),
        ),
      }),
    ),
  }),
  preview('support.rma', {
    items: z.array(
      o({
        id: text,
        deviceId: text.nullable(),
        serialSuffix: text,
        status: z.enum(['requested', 'approved', 'received', 'replacement_sent', 'closed']),
        createdAt: instant,
        updatedAt: instant,
      }),
    ),
  }),
  preview('referrals', {
    code: text.nullable(),
    joinedCount: z.number().int().nonnegative(),
    rewardMonths: z.number().int().nonnegative(),
  }),
  preview('billing.subscription', {
    status: z.enum(['active', 'lapsed', 'not_configured']),
    plan: z.literal('demo').nullable(),
    nextBillingAt: instant.nullable(),
  }),
  preview('organization.management', {
    organization: o({
      id: text,
      name: text,
      role: z.enum(['owner', 'admin', 'editor']),
      screenIds: z.array(text),
    }).nullable(),
  }),
  preview('parcels.tracking', {
    automaticTracking: z.literal(false),
    reason: z.literal('NO_VERIFIED_FREE_API'),
    items: z.array(
      o({
        id: text,
        label: text,
        carrier: z.enum(['omniva', 'dpd', 'smartposti']),
        status: demoParcelStatusSchema,
        updatedAt: instant,
      }),
    ),
  }),
]);
export const demoCatalogueSchema = o({
  demo: z.literal(true),
  profile: o({ userId: text, kind: z.enum(['family', 'single', 'organization-admin']) }),
  items: z.array(demoModuleSchema).max(9),
  nextCursor: z.null(),
  updatedAt: instant,
  stale: z.literal(false),
  source: o({ id: z.literal('hommik:demo-catalog'), type: z.literal('mock'), observedAt: instant }),
});
export type DemoCatalogue = z.infer<typeof demoCatalogueSchema>;
