import z from "zod";

export const createEventResponseInput = z.object({
  email: z.email(),
  eventId: z.uuidv7(),
  attendees: z.array(
    z.object({
      name: z.string(),
      age: z.number().positive().min(8).max(80),
      gender: z.enum(["male", "female", "others"]),
    }),
  ),
});
