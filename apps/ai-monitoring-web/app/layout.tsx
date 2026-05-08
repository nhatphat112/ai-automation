import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Monitoring Web",
  description: "Control room for errors, bug tasks, and server health."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
