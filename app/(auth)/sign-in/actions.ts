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
    const parsedSigninInput = signinInput.parse({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });
    const { error } = await getAuthServer().signIn.email(parsedSigninInput);
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (error) {
    if (error instanceof ZodError) {
      return { success: false, error: z.prettifyError(error) };
    }
    console.error("Error at signin", error);
    return { success: false, error: "Internal Server Error" };
  }
};
