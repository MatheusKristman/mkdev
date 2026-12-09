import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { chamadaDoHero } from "@/content/hero"
import { site } from "@/content/site"

// Prévia de link (WhatsApp, LinkedIn etc.) para todas as páginas: o logo A e a
// chamada do hero no visual noir. É gerada no build.

export const alt = `${site.marca}: ${chamadaDoHero.inicio} ${chamadaDoHero.enfase}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// O ImageResponse não lê variáveis CSS: estes valores repetem os tokens da
// identidade definidos em `app/globals.css`.
const cores = {
  noir: "#0a0b0d",
  luz: "#edeef0",
  nevoa: "#a8afba",
  feixe: "#5b8cff",
  feixeSuave: "#94b4ff",
  feixeBrilho: "rgba(91, 140, 255, 0.26)",
}

// O ImageResponse só aceita ttf, otf e woff. Os arquivos são o subconjunto
// latino das fontes do site (Google Fonts, licença OFL).
const lerFonte = (arquivo: string) =>
  readFile(join(process.cwd(), "assets/fontes", arquivo))

const [interTightLight, interTightMedium, instrumentSerifItalic] =
  await Promise.all([
    lerFonte("InterTight-Light.ttf"),
    lerFonte("InterTight-Medium.ttf"),
    lerFonte("InstrumentSerif-Italic.ttf"),
  ])

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: cores.noir,
          backgroundImage: `radial-gradient(ellipse 70% 60% at 50% 0%, ${cores.feixeBrilho}, transparent)`,
          color: cores.luz,
          fontFamily: "Inter Tight",
        }}
      >
        {/* Logo A, "Cursor de luz": repete `components/site/logo.tsx` em estilos
            inline, porque o ImageResponse não lê classes do Tailwind. */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 1 }}>
          <span
            style={{
              fontSize: 40,
              fontWeight: 500,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            mk
          </span>
          <span
            style={{
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              fontSize: 44,
              lineHeight: 0.92,
            }}
          >
            dev
          </span>
          <span
            style={{
              width: 20,
              height: 4,
              marginLeft: 5,
              marginBottom: 5,
              backgroundColor: cores.feixe,
              boxShadow: `0 0 14px ${cores.feixe}, 0 0 30px ${cores.feixe}`,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            lineHeight: 1,
            letterSpacing: "-0.045em",
          }}
        >
          <span style={{ fontWeight: 300 }}>{chamadaDoHero.inicio}</span>
          <span
            style={{
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              letterSpacing: "-0.015em",
              color: cores.feixeSuave,
              textShadow: `0 0 40px ${cores.feixeBrilho}`,
            }}
          >
            {chamadaDoHero.enfase}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 24,
            fontWeight: 300,
            color: cores.nevoa,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 9,
              backgroundColor: cores.feixe,
              boxShadow: `0 0 12px ${cores.feixe}`,
            }}
          />
          {`${site.nome} · ${site.profissao}`}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter Tight", data: interTightLight, weight: 300 },
        { name: "Inter Tight", data: interTightMedium, weight: 500 },
        {
          name: "Instrument Serif",
          data: instrumentSerifItalic,
          weight: 400,
          style: "italic",
        },
      ],
    }
  )
}
