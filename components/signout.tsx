"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { getAuthClient } from "@/lib/auth/client";

export default function Signout() {
  const router = useRouter();
  const handleSignout = async () => {
    try {
      await getAuthClient().signOut();
      toast.success("Signout Success");
      router.push("/sign-in");
    } catch (error) {
      console.error(error);
      toast.danger("Signout Failed");
    }
  };
  return (
    <Button variant="danger-soft" onClick={handleSignout} className="w-full">
      Signout
    </Button>
  );
}
