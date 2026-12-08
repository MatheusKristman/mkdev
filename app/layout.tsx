import type { Metadata } from "next"
import { Geist, Instrument_Serif } from "next/font/google"
import "./globals.css"

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Matheus Kristman — Desenvolvedor fullstack | Sites, sistemas e SaaS",
  description:
    "Desenvolvo sites institucionais, landing pages, sistemas web e SaaS sob medida, do design ao deploy. Vamos tirar seu projeto do papel?",
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${geist.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  )
}
