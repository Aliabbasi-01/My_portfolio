import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Ali — Software Engineer",
  description: "Software Engineer specializing in Android, Flutter, software architecture, cloud computing and DevOps exploration.",
  keywords: ["Muhammad Ali", "Software Engineer", "Flutter", "Android", "Next.js", "Cloud Computing", "DevOps"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f6f7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
