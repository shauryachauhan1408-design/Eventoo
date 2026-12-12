import * as z from "zod";

export const signinInput = z.object({
  email: z.email().trim(),
  password: z.string().min(8),
});
