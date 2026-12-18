import { Grip, Xmark } from "@gravity-ui/icons";
import { Button, Input } from "@heroui/react";
import { useFiles } from "files-sdk/react";
import Image from "next/image";
import { useState } from "react";
import { useDropzone } from "react-dropzone";

export function DropZone({ posterKey: pKey }: { posterKey?: string }) {
  const files = useFiles({
    endpoint: "/api/files",
  });
  const [posterKey, setPosterKey] = useState(pKey ?? "");
  const [localUrl, setLocalUrl] = useState(
    pKey ? `${process.env.NEXT_PUBLIC_POSTER_BASE_URL}/${pKey}` : "",
  );
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: async (acceptedFiles) => {
      setLocalUrl(URL.createObjectURL(acceptedFiles[0]));
      const { key } = await files.upload(acceptedFiles[0]);
      setPosterKey(key);
    },
    maxFiles: 1,
    accept: { "image/*": [] },
  });

  return (
    <div
      {...getRootProps()}
      className="w-full bg-surface-tertiary h-48 flex flex-col justify-center items-center rounded-4xl cursor-pointer relative overflow-hidden"
    >
      {!posterKey ? (
        <Input
          {...getInputProps()}
          onLoad={() => URL.revokeObjectURL(localUrl)}
        />
      ) : (
        <>
          <Image
            alt="Event Poster"
            width={480}
            height={480}
            src={localUrl}
            className="object-cover"
            unoptimized
          />
          <Button
            onClick={() => setPosterKey("")}
            className="absolute bottom-3 right-3"
            isIconOnly
          >
            {" "}
            <Xmark />
          </Button>
        </>
      )}
      <Grip />
      <p>Drag 'n' drop, or click to select</p>
      <Input hidden value={posterKey} name="poster_key" readOnly />
    </div>
  );
}
