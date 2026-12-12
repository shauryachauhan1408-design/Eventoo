"use client";
import { Person } from "@gravity-ui/icons";
import {
  Avatar,
  Button,
  Card,
  CardContent,
  Input,
  Label,
  Spinner,
  toast,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { signin } from "./actions";

export default function Signin() {
  const [state, formAction, pending] = useActionState(signin, {
    success: false,
  });
  const router = useRouter();
  useEffect(() => {
    if (state.error) {
      toast.danger(state.error);
    } else if (state.success) {
      toast.success("Signin Success");
      router.push("/");
    }
  }, [state, router]);
  return (
    <div className="bg-background min-h-screen flex justify-center items-center">
      <form action={formAction}>
        <Card className="w-[320px] max-w-full flex flex-col items-center justify-center p-5">
          <Card.Header>
            <Avatar>
              <Person />
            </Avatar>
          </Card.Header>
          <CardContent className="w-full flex flex-col items-center justify-center gap-4">
            <p>Welcome Back</p>
            <div className="flex flex-col gap-1 w-full">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                placeholder="jane@example.com"
                type="email"
                variant="secondary"
              />
            </div>
            <div className="flex flex-col gap-1 w-full">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                placeholder="••••••••"
                type="password"
                variant="secondary"
              />
            </div>
          </CardContent>
          <Card.Footer className="w-full gap-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => router.push("/sign-up")}
            >
              Go to Signup
            </Button>
            <Button className="w-full" type="submit" isDisabled={pending}>
              {pending ? <Spinner size="sm" color="current" /> : "Signin"}
            </Button>
          </Card.Footer>
        </Card>
      </form>
    </div>
  );
}
