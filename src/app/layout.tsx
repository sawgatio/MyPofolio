import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sawgat Chhetri | Backend & Applied AI Developer",
  description: "Backend and applied AI developer in India building reliable systems.",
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
