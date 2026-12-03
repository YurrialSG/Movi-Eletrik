import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Movi Eletrik — Mobilidade elétrica, onde você precisar",
  description:
    "Plataforma de mobilidade elétrica em Pelotas, RS. Transporte de passageiros, entrega rápida e logística com veículos elétricos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-black text-brand-white">
        {children}
      </body>
    </html>
  );
}
