import type { Metadata } from "next";
import "./globals.css";
import { Orbitron, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/Providers";
import { CosmicBackground } from "@/components/CosmicBackground";
import { AmbientAudioController } from "@/components/AmbientAudioController";
import { CursorTrail } from "@/components/CursorTrail";

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stellar-navigator.space"),
  title: "STELLAR NAVIGATOR | NASA Space Apps Challenge 2025",
  description:
    "STELLAR NAVIGATOR: AI-powered cosmic exploration platform predicting space weather and safeguarding Earth's communications.",
  openGraph: {
    title: "STELLAR NAVIGATOR | NASA Space Apps Challenge 2025",
    description:
      "AI-powered cosmic exploration platform predicting space weather impacts on Earth.",
    images: [
      {
        url: "/images/stellar-navigator-og.svg",
        width: 1200,
        height: 630,
        alt: "STELLAR NAVIGATOR mission control interface"
      }
    ],
    type: "website",
    url: "https://stellar-navigator.space"
  },
  twitter: {
    card: "summary_large_image",
    title: "STELLAR NAVIGATOR",
    description: "Navigating cosmic weather for resilient communication systems.",
    creator: "@aaryanchoudhary",
  images: ["/images/stellar-navigator-og.svg"]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-space-navy">
      <body
        className={`${orbitron.variable} ${spaceGrotesk.variable} bg-space-navy text-text-soft antialiased`}
      >
        <Providers>
          <AmbientAudioController />
          <CosmicBackground />
          <CursorTrail />
          <div className="relative min-h-screen">
            <div className="nebula-overlay" aria-hidden="true" />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
