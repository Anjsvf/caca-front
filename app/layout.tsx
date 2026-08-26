import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Caça-Palavras em Português | Jogo Infinito",
  description:
    "Jogo de caça-palavras gratuito e infinito em português. Encontre palavras escondidas no grid em modo livre ou competitivo contra o relógio.",
  keywords: [
    "caça palavras",
    "caça palavras português",
    "jogo de palavras",
    "word search",
    "jogo online grátis",
    "caça palavras infinito",
  ],
  authors: [{ name: "Antonio", url: "https://github.com/Anjsvf" }],
  creator: "Antonio",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Caça-Palavras em Português | Jogo Infinito",
    description:
      "Jogo de caça-palavras gratuito e infinito em português. Modo livre ou competitivo contra o relógio.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "Caça-Palavras em Português",
    description: "Jogo de caça-palavras gratuito e infinito em português.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}