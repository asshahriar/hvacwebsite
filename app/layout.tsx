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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
