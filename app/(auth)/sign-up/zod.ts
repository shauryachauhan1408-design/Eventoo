import * as z from "zod";

export const signupInput = z.object({
  name: z.string().trim(),
  email: z.email().trim(),
  password: z.string().min(8),
});
