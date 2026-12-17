import { getAuthServer } from "./lib/auth/server";

export default getAuthServer().middleware({
  loginUrl: "/sign-in",
  publicRoutes: ["/forms"],
});

export const config = {
  matcher: ["/events", "/forms"],
};
