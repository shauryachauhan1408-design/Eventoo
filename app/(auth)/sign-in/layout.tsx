import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Eventoo | Signin",
  description: "Managing events is super easy",
};

export default function SigninLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
