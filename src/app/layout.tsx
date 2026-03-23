import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { GameProvider } from "@/lib/store";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ascendant Learning — Local-First AI Education for ASEAN",
  description:
    "Transform your study materials into epic boss battles. Powered by WebGPU local inference — no internet required. Join the ASEAN Creator Festival.",
  keywords: [
    "ASEAN education", "AI learning", "WebGPU", "offline learning",
    "gamified education", "procedural content generation", "mesh networking",
  ],
  authors: [{ name: "Ascendant Learning Team" }],
  openGraph: {
    title: "Ascendant Learning",
    description: "Local-First Web-AI for Agentic Adoption across ASEAN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased bg-slate-900 text-slate-50 font-[family-name:var(--font-outfit)] min-h-screen selection:bg-green-500 selection:text-white`}
      >
        <GameProvider>
          <main className="w-full min-h-screen bg-slate-900 overflow-hidden relative">
            {children}
          </main>
        </GameProvider>
      </body>
    </html>
  );
}
