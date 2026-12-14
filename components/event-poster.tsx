import { useFiles } from "files-sdk/react";
import Image from "next/image";

export async function EventPoster({ posterKey }: { posterKey?: string }) {
  const files = useFiles({
    endpoint: "/api/files",
  });

  if (posterKey) {
    const posterUrl = await files.url(posterKey);
    return (
      <Image alt="Event Poster" width={480} height={480} src={posterUrl} />
    );
  }

  return null;
}
