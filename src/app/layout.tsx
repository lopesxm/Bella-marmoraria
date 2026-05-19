import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bella Pedra | Marmoraria em Limeira - SP",
  description:
    "Marmoraria especializada em granitos, mármores e quartzos em Limeira - SP. Atendemos todo o estado de São Paulo.",
  keywords: "marmoraria, granito, mármore, quartzo, Limeira, SP",
  openGraph: {
    title: "Bella Pedra | Marmoraria em Limeira - SP",
    description: "Acabamento sofisticado para ambientes de alto padrão",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${cormorant.variable} ${manrope.variable} font-sans antialiased bg-white`}>
        {children}
      </body>
    </html>
  );
}
