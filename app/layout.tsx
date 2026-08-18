import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import GridOverlay from "@/components/GridOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F2F0EA",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "STUDIO XYZ | ARCHITECTURE / 01 — Interior Architecture & Spatial Design",
  description: "A digital architecture archive and interior design practice based in Hyderabad. Specialized in cast concrete monoliths, penthouses, and bespoke contemporary spatial design.",
  keywords: ["Interior Architecture", "Luxury Interior Design", "Contemporary Architecture", "Hyderabad Architecture", "Bespoke Millwork", "Architectural Blueprints", "Awwwards Portfolio"],
  authors: [{ name: "STUDIO XYZ" }],
  openGraph: {
    title: "STUDIO XYZ | ARCHITECTURE / 01",
    description: "Spaces designed around human intention and material purity. Architectural drafting archive and portfolio.",
    url: "https://studioxyz-architecture.com",
    siteName: "STUDIO XYZ",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased scroll-smooth selection:bg-[#FF4D00] selection:text-white`}
    >
      <body className="bg-[#F2F0EA] text-[#111111] min-h-screen relative font-sans flex flex-col">
        <SmoothScroll>
          <CustomCursor />
          <GridOverlay />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
