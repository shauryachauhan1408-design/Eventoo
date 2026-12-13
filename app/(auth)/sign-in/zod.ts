import z from "zod/v4";

export const signinInput = z.object({
  email: z.email().trim(),
  password: z.string().min(8),
});
