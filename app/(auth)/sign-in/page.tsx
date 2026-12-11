"use client";
import { Person } from "@gravity-ui/icons";
import {
  Avatar,
  Button,
  Card,
  CardContent,
  Spinner,
  toast,
} from "@heroui/react";
import { useState } from "react";
import { GoogleLogo } from "@/components/google-logo";
import { authClient } from "@/lib/auth-client";

export default function Signin() {
  const [isPending, setIsPending] = useState(false);
  const handleGoogleSignIn = async () => {
    await authClient.signIn.social(
      {
        provider: "google",
        callbackURL: "/",
      },
      {
        onRequest: () => setIsPending(true),
        onError: (ctx) => {
          toast.danger(ctx.error.message);
          setIsPending(false);
        },
      },
    );
  };
  return (
    <div className="bg-background min-h-screen flex justify-center items-center">
      <Card className="w-[320px] max-w-full flex flex-col items-center justify-center p-5">
        <Card.Header>
          <Avatar>
            <Person />
          </Avatar>
        </Card.Header>
        <CardContent className="w-full flex flex-col items-center justify-center">
          <p>Welcome Back</p>
          <Button
            variant="tertiary"
            className="w-full"
            onClick={handleGoogleSignIn}
            isDisabled={isPending}
          >
            {isPending ? <Spinner size="sm" /> : <GoogleLogo />}
            Continue with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
