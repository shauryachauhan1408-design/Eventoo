import { createNeonAuth } from "@neon/auth/next/server";

let auth: ReturnType<typeof createNeonAuth> | null = null;

export const getAuthServer = () => {
  if (!auth) {
    auth = createNeonAuth({
      baseUrl: process.env.NEON_AUTH_BASE_URL as string,
      cookies: {
        secret: process.env.NEON_AUTH_COOKIE_SECRET as string,
      },
    });
  }
  return auth;
};
