import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stonewood Architects — Architecture, Interiors &amp; Turnkey Builds, Gurugram",
  description:
    "An architecture &amp; interiors studio in Gurugram led by Sandeep Kamboj. Residential, hospitality and commercial projects — concept to handover. HUDA-registered, twenty years on the drawing board.",
  authors: [{ name: "Stonewood Architects" }],
  keywords: [
    "Gurugram architect",
    "Sandeep Kamboj architect",
    "DLF residential design",
    "farmhouse architect Gurgaon",
    "interior designer Gurugram",
    "turnkey build Gurgaon",
    "HUDA registered architect",
    "Stonewood Architects",
  ],
  openGraph: {
    title: "Stonewood Architects — Gurugram",
    description: "Architecture, interiors and turnkey builds. Concept to handover.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <div className="concrete-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
