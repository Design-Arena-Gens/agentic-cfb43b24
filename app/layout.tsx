import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexaTech | Advanced IT Solutions",
  description: "Cutting-edge technology solutions for the future",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="antialiased">{children}</body>
    </html>
  );
}
