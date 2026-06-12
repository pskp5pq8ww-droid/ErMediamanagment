import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { GrainOverlay } from "@/components/GrainOverlay";
import { HeaderMenu } from "@/components/HeaderMenu";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ERA Digital Management — Business Growth Systems",
  description:
    "ERA Digital Management builds Business Growth Systems that connect operations, data, automation and digital assets so businesses can save time, reduce costs and grow with clarity.",
  keywords: [
    "digital systems",
    "business infrastructure",
    "process automation",
    "operational visibility",
    "client databases",
    "Business Growth Systems",
    "BGS",
    "Australia",
  ],
  openGraph: {
    title: "ERA Digital Management — Business Growth Systems",
    description:
      "Digital management for businesses that need connected operations, automation, visibility and growth systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#020611",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={inter.variable}>
      <body>
        <GrainOverlay />
        <HeaderMenu />
        {children}
      </body>
    </html>
  );
}
