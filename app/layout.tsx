import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Geist_Mono, Instrument_Serif, Inter_Tight } from "next/font/google"

import { Header } from "@/components/site/header"
import { scriptDaEntrada } from "@/components/site/marca-da-entrada"
import { Rodape } from "@/components/site/rodape"
import { Toaster } from "@/components/ui/sonner"
import { site } from "@/content/site"

import "./globals.css"

// Títulos em peso 300, texto em 400.
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
})

// Serifa itálica: só para a palavra de ênfase.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// Cada página define o próprio título e a própria descrição. O `openGraph`
// fica só aqui: se uma página definir o dela, substitui este inteiro (o merge
// é raso). Título e descrição das prévias vêm dos de cada página, e a imagem,
// do `opengraph-image.tsx`.
export const metadata: Metadata = {
  metadataBase: new URL(site.dominio),
  title: { default: site.marca, template: `%s · ${site.marca}` },
  description: `Portfólio de ${site.nome}, ${site.profissao}.`,
  applicationName: site.marca,
  authors: [{ name: site.nome, url: site.dominio }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.marca,
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      // Faz o Next desligar a rolagem suave nas trocas de página.
      data-scroll-behavior="smooth"
      className={`dark ${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable} antialiased`}
      // O script da entrada marca o <html> antes da hidratação.
      suppressHydrationWarning
    >
      <head>
        {/*
         * Antes da primeira pintura: na página inicial, decide se as peças
         * começam escondidas para a entrada. Fica no layout, que não
         * re-renderiza nas navegações no cliente.
         */}
        <script dangerouslySetInnerHTML={{ __html: scriptDaEntrada }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Rodape />
        <Toaster />
        {/* Analytics sem cookies: só dados de navegação anônimos. */}
        <Analytics />
      </body>
    </html>
  )
}
