import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const bricolageGrotesque = localFont({
  src: "../public/fonts/BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf",
  variable: "--font-bricolage-grotesque",
});

export const metadata: Metadata = {
  title: "Eventoo",
  description: "Managing events is super easy",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
