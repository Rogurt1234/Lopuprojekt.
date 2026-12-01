import { z } from 'zod';
import { strict as o, timestamp as t } from './v4-types.js';
import { familyMeta, familyDateSchema } from './household-types.js';
const s = z.string(),
  nullable = s.nullable(),
  color = s.regex(/^#[a-fA-F0-9]{6}$/),
  name = s.trim().min(1).max(100),
  id = s.min(1).max(150);
export const calendarKindSchema = z.enum(['google', 'outlook', 'ics']);
export const calendarSettingsSchema = o({
  name,
  color,
  householdId: id.nullable().default(null),
  displayOnDevices: z.boolean().default(false),
});
export const calendarIcsInput = o({ ...calendarSettingsSchema.shape, url: z.url().max(4096) });
export const calendarPatch = o({
  name: name.optional(),
  color: color.optional(),
  householdId: id.nullable().optional(),
  displayOnDevices: z.boolean().optional(),
});
export const calendarConnectionSchema = o({
  id: s,
  kind: calendarKindSchema,
  name: s,
  color,
  ownerId: s,
  ownerName: s,
  householdId: nullable,
  displayOnDevices: z.boolean(),
  sourceHost: s,
  connected: z.boolean(),
  canCreate: z.boolean(),
  lastSuccessAt: t.nullable(),
  lastError: nullable,
  createdAt: t,
  updatedAt: t,
});
export const calendarViewSchema = o({ id: s, name: s, color, ownerId: s, ownerName: s });
export const agendaEventSchema = o({
  id: s,
  calendarIds: z.array(s),
  title: s,
  description: nullable,
  from: t,
  to: t,
  allDay: z.boolean(),
  location: nullable,
  url: nullable,
});
export const calendarSourceEventSchema = o({
  uid: s,
  externalId: s,
  title: s,
  description: nullable,
  from: t,
  to: t,
  dateFrom: z.iso.date().nullable(),
  dateTo: z.iso.date().nullable(),
  allDay: z.boolean(),
  location: nullable,
  url: nullable,
});
export type CalendarSourceEvent = z.infer<typeof calendarSourceEventSchema>;
export const agendaSchema = o({
  from: t,
  to: t,
  timezone: s,
  calendars: z.array(calendarViewSchema),
  items: z.array(agendaEventSchema),
  available: z.boolean(),
  truncated: z.boolean(),
  unavailableConnectionIds: z.array(s),
  ...familyMeta,
});
export const agendaQuery = o({
  date: familyDateSchema.optional(),
  days: z.coerce
    .number()
    .refine((v) => v === 1 || v === 7)
    .default(1),
});
export const calendarEventInput = o({
  requestId: z.uuid(),
  title: name,
  from: t,
  to: t,
  allDay: z.boolean().default(false),
  location: s.trim().max(200).optional(),
}).superRefine((v, c) => {
  if (
    Date.parse(v.to) <= Date.parse(v.from) ||
    Date.parse(v.to) - Date.parse(v.from) > 31 * 86400000
  )
    c.addIssue({
      code: 'custom',
      message: 'Events require a positive duration of at most 31 days',
    });
});
