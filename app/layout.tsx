import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArcticFlow HVAC — Premium Heating & Cooling Services",
  description:
    "Expert HVAC installation, repair, and maintenance for homes and businesses. Licensed & certified since 2001. Available 24/7 for emergencies.",
  keywords: "HVAC, heating, cooling, air conditioning, repair, installation, maintenance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head></head>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
