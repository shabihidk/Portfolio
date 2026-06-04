import type { Metadata, Viewport } from "next";
import { Inter, Rajdhani } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hud",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.aincradTitle,
  description: `${site.fullName} — Rising Senior CS @ GIKI. Dive into ${site.aincradTitle}: AI systems, parallel computing, and bare-metal assembly.`,
  openGraph: {
    title: site.aincradTitle,
    description: site.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#04070f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${rajdhani.variable}`}>
      <body>{children}</body>
    </html>
  );
}
