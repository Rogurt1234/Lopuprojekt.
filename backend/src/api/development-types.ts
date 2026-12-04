import { z } from 'zod';
export const developmentNowSchema = z.iso
  .datetime({ offset: true })
  .max(40)
  .regex(/^(?:20\d{2}|2100)-/, 'Use a year from 2000 through 2100.');
