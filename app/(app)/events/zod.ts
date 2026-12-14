import z from "zod/v4";

export const createEventInput = z.object({
  posterKey: z.string().optional(),
  name: z.string(),
  description: z.string().optional(),
  venue: z.string(),
  fee: z.coerce.number().min(0),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
  startTime: z.iso.time(),
  endTime: z.iso.time(),
  timeZone: z.string(),
  capacity: z.coerce.number().min(1),
});
