import type { Metadata } from "next";
import { Cormorant, IBM_Plex_Mono, Public_Sans } from "next/font/google";
import Watermark from "@/components/Watermark";
import { LOGO } from "@/data/logo";
import "./globals.css";

// Fontes variáveis SEM lista de weights: declarar weights específicos quebra
// o build do Turbopack na Vercel (lição Arpejo).
const cormorant = Cormorant({ subsets: ["latin"], variable: "--font-cormorant" });
const publicsans = Public_Sans({ subsets: ["latin"], variable: "--font-public" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex" });

export const metadata: Metadata = {
  title: "Vigore Mármores e Granitos — bancadas sob medida em Novo Hamburgo/RS",
  description:
    "Bancadas sob medida em pedra natural e Dekton para cozinhas, banheiros e áreas gourmet em Novo Hamburgo e região. Medição, corte, acabamento e instalação. Peça seu orçamento pelo WhatsApp.",
  icons: { icon: LOGO },
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  other: {
    copyright:
      "© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${publicsans.variable} ${plex.variable}`}>
      <body>
        {children}
        <Watermark />
      </body>
    </html>
  );
}
