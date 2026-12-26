import type { Metadata, Viewport } from "next";
import "./globals.css";
import { couple, nikah, formatIST } from "@/lib/wedding";

export const viewport: Viewport = {
  themeColor: "#102f40",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `${couple} | Wedding Invitation`,
  description: `Join us for the wedding of ${couple} on ${formatIST(nikah.start, { dateStyle: "long" })}.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
