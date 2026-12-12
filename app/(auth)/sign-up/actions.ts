"use server";

import z, { ZodError } from "zod";
import { getAuthServer } from "@/lib/auth/server";
import type { SignupResponse } from "@/types";
import { signupInput } from "./zod";

export const signup = async (
  _prevState: { success: boolean; error?: string },
  formData: FormData,
): Promise<SignupResponse> => {
  try {
    const { name, email, password } = signupInput.parse({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });
    const { error } = await getAuthServer().signUp.email({
      name,
      email,
      password,
    });
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true, email };
  } catch (error) {
    console.error("Error at signup", error);
    if (error instanceof ZodError) {
      return { success: false, error: z.prettifyError(error) };
    }
    return { success: false, error: "Internal Server Error" };
  }
};
