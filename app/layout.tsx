import type { Metadata, Viewport } from "next"
import { Geist_Mono, Instrument_Serif, Inter_Tight } from "next/font/google"
import { Header } from "@/components/site/header"
import { Rodape } from "@/components/site/rodape"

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

export const metadata: Metadata = {
  title: { default: "MKDev", template: "%s · MKDev" },
  description: "Portfólio de Matheus Kristman",
}

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Rodape />
      </body>
    </html>
  )
}
