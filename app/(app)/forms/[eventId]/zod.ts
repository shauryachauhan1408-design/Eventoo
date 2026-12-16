import z from "zod/v4";

export const createEventResponseInput = z.object({
  email: z.email(),
  eventId: z.uuidv7(),
  attendeeCount: z.coerce.number().positive(),
  attendees: z.array(
    z.object({
      name: z.string(),
      age: z.coerce.number().positive().min(8).max(80),
      gender: z.enum(["male", "female", "others"]),
    }),
  ),
});
