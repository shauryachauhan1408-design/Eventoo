import { getAuthServer } from "@/lib/auth/server";

export const { GET, POST, PUT, PATCH, DELETE } = getAuthServer().handler();
