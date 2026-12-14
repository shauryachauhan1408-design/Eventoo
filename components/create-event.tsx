"use client";
import { Input } from "@heroui/react";
import { useFiles } from "files-sdk/react";
import { type ChangeEvent, useState } from "react";

export function CreateEvent() {
  const [imageKey, setImageKey] = useState("");
  const files = useFiles({
    endpoint: "/api/files",
  });
  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (!e.target.files) return;

    try {
      const { key } = await files.upload(e.target.files[0]);
      setImageKey(key);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      {imageKey}
      <Input type="file" onChange={handleUpload} accept="image/*" />
    </div>
  );
}
