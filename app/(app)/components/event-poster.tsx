"use client";
import { toast } from "@heroui/react";
import { useFiles } from "files-sdk/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function EventPoster({ posterKey }: { posterKey?: string }) {
  const [posterUrl, setPosterUrl] = useState("");
  const files = useFiles({
    endpoint: "/api/files",
  });

  useEffect(() => {
    const fetchposterUrl = async () => {
      if (!posterKey) return;
      files
        .url(posterKey)
        .then((url) => setPosterUrl(url))
        .catch((_e) => toast.danger("Failed to fetch poster"));
    };
    fetchposterUrl();
  }, [posterKey, files]);

  if (posterUrl) {
    return (
      <Image
        alt="Event Poster"
        width={480}
        height={480}
        src={posterUrl}
        className="absolute inset-0 h-full w-full object-cover"
        unoptimized
      />
    );
  }

  return null;
}
