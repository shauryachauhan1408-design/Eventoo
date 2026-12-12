"use client";
import { Card, CardContent, InputOTP, Label, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { getAuthClient } from "@/lib/auth/client";

export default function VerifyOtp({
  searchParams,
}: {
  searchParams: Promise<{ email: string }>;
}) {
  const [otp, setOtp] = useState<string>("");
  const router = useRouter();
  const { email } = use(searchParams);

  useEffect(() => {
    const verifyOtp = async () => {
      if (otp.length === 6) {
        getAuthClient()
          .emailOtp.verifyEmail({
            email,
            otp,
          })
          .then(() => {
            toast.success("OTP Verification Success");
            router.push("/");
          })
          .catch((err) => toast.danger(err.message));
      }
    };
    verifyOtp();
  }, [otp, email, router]);

  return (
    <div className="bg-background min-h-screen flex justify-center items-center">
      <Card className="w-[320px] max-w-full flex flex-col items-center justify-center p-5">
        <CardContent className="w-full flex flex-col items-center justify-center gap-4">
          <div className="flex flex-col gap-1">
            <Label>Verify account</Label>
            <p className="text-sm text-muted">
              We&apos;ve sent a code to {email}
            </p>
          </div>
          <InputOTP
            maxLength={6}
            onChange={(v) => setOtp(v)}
            variant="secondary"
          >
            <InputOTP.Group>
              <InputOTP.Slot index={0} />
              <InputOTP.Slot index={1} />
              <InputOTP.Slot index={2} />
            </InputOTP.Group>
            <InputOTP.Separator />
            <InputOTP.Group>
              <InputOTP.Slot index={3} />
              <InputOTP.Slot index={4} />
              <InputOTP.Slot index={5} />
            </InputOTP.Group>
          </InputOTP>
        </CardContent>
      </Card>
    </div>
  );
}
