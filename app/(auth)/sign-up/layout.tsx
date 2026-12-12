import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Eventoo | Signup",
  description: "Managing events is super easy",
};

export default function SignupLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
