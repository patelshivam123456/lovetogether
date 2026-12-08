import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shivam ❤️ Divya – Our Little Love Story",
  description: "Ten Questions, One Beautiful Story, Infinite Love.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
