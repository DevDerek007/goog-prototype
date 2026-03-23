import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Goog - Gamified Learning",
  description: "Transform static learning materials into dynamic game journeys",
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
        <main className="max-w-md mx-auto min-h-screen bg-slate-800 shadow-2xl overflow-hidden relative border-x border-slate-700">
          {children}
        </main>
      </body>
    </html>
  );
}
