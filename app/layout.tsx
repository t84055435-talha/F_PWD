import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BusinessPilot | Account Recovery",
  description: "Reset your BusinessPilot account password securely.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
