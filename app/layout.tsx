import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Org Revenue Engine",
  description:
    "North Star workshops, benchmarks, and operating systems for product leaders who need product to become a revenue engine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
