"use server";

import z, { ZodError } from "zod";
import { getAuthServer } from "@/lib/auth/server";
import type { SigninResponse } from "@/types";
import { signinInput } from "./zod";

export const signin = async (
  _prevState: { success: boolean; error?: string },
  formData: FormData,
): Promise<SigninResponse> => {
  try {
    const { email, password } = signinInput.parse({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });
    const { error } = await getAuthServer().signIn.email({ email, password });
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (error) {
    console.error("Error at signin", error);
    if (error instanceof ZodError) {
      return { success: false, error: z.prettifyError(error) };
    }
    return { success: false, error: "Internal Server Error" };
  }
};
