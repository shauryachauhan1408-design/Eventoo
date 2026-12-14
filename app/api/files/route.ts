import { createFiles, FilesError } from "files-sdk";
import { createFilesRouter } from "files-sdk/api";
import { neon } from "files-sdk/neon";
import { createRouteHandler } from "files-sdk/next";
import { getAuthServer } from "@/lib/auth/server";

const router = createFilesRouter({
  files: createFiles({
    adapter: neon({ bucket: process.env.S3_BUCKET as string }),
  }),
  authorize: async () => {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      throw new FilesError("Unauthorized", "sign in");
    }
    return { keyPrefix: `users/${session.user.id}/` };
  },
});

export const { GET, POST, PUT } = createRouteHandler(router);
