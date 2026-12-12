import { getAuthServer } from "./lib/auth/server";

export default getAuthServer().middleware({
  loginUrl: "/sign-in",
});

export const config = {
  matcher: ["/", "/events"],
};
