"use client";

import { createAuthClient } from "@neon/auth/next";

let authClient: ReturnType<typeof createAuthClient> | null = null;

export const getAuthClient = () => {
  if (!authClient) {
    authClient = createAuthClient();
  }
  return authClient;
};
