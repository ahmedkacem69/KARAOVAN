import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Unbounded } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import IntroAnimation from "@/components/ui/IntroAnimation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

// Typo des grands titres : sans-serif épaisse et impactante (voir --font-heading dans globals.css).
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Karao'van | Karaoké VIP ambulant à Paris",
  description:
    "Karao'van, le premier karaoké VIP ambulant à Paris à bord d'un Mercedes Classe V. Réservez votre soirée karaoké privée pour anniversaires, EVJF, EVG et évènements d'entreprise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${unbounded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-noir text-blanc">
        <IntroAnimation />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
