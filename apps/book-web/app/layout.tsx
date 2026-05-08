import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Book Web",
  description: "Book Store web foundation for Book AI System."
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
