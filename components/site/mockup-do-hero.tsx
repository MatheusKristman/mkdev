import { Lock } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"

import type { ConfiguracaoDoSite, Imagem } from "@/content/site"
import { cn } from "@/lib/utils"

type Props = {
  /** Domínio exibido na barra da janela central. */
  dominio: string
  prints: ConfiguracaoDoSite["hero"]["prints"]
}

/**
 * Três janelas de navegador com os prints do hero: a central em destaque, com
 * cadeado e domínio na barra, e duas laterais esmaecidas e rotacionadas, que
 * somem abaixo de 760px.
 */
export function MockupDoHero({ dominio, prints }: Props) {
  return (
    <div className="relative mx-auto mt-18 max-w-[1240px] min-[761px]:h-[540px]">
      <JanelaLateral lado="esquerda" print={prints.esquerda} />
      <JanelaLateral lado="direita" print={prints.direita} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 z-1 h-[520px] w-[800px] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--feixe-brilho),transparent_75%)]"
      />

      <div className="relative z-2 mx-auto w-[min(760px,100%)] overflow-hidden rounded-xl border border-janela-borda-destaque bg-grafite shadow-[0_40px_120px_rgb(0_0_0/0.7),0_0_0_1px_rgb(255_255_255/0.02)]">
        <BarraDaJanela tamanho="central">
          <span className="absolute left-1/2 flex h-[22px] max-w-[calc(100%-140px)] -translate-x-1/2 items-center gap-1.5 rounded-md bg-janela-endereco px-3.5 text-xs leading-[normal] font-normal text-nevoa">
            <Lock aria-hidden="true" className="size-2.5 shrink-0" strokeWidth={1.3} />
            <span className="truncate">{dominio}</span>
          </span>
        </BarraDaJanela>
        <Print
          print={prints.central}
          sizes="(max-width: 800px) 100vw, 760px"
          preload
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-3 h-20 bg-linear-to-b from-noir/0 to-noir to-92% min-[761px]:h-40"
      />
    </div>
  )
}

function JanelaLateral({
  lado,
  print,
}: {
  lado: "esquerda" | "direita"
  print: Imagem
}) {
  return (
    <div
      className={cn(
        "absolute top-18 z-1 w-[46%] max-w-[560px] brightness-55 max-[761px]:hidden",
        lado === "esquerda"
          ? "left-0 origin-right -rotate-[1.5deg]"
          : "right-0 origin-left rotate-[1.5deg]"
      )}
    >
      <div className="overflow-hidden rounded-[10px] border border-janela-borda bg-grafite shadow-[0_30px_80px_rgb(0_0_0/0.6)]">
        <BarraDaJanela tamanho="lateral" />
        <Print print={print} sizes="560px" />
      </div>
    </div>
  )
}

const barras = {
  central: { barra: "h-[38px] px-4", ponto: "size-2.5" },
  lateral: { barra: "h-[34px] px-3.5", ponto: "size-[9px]" },
} as const

function BarraDaJanela({
  tamanho,
  children,
}: {
  tamanho: keyof typeof barras
  children?: ReactNode
}) {
  const estilo = barras[tamanho]

  return (
    <div
      className={cn(
        "relative flex items-center gap-1.5 border-b border-janela-divisoria bg-janela-barra",
        estilo.barra
      )}
    >
      {[0, 1, 2].map((ponto) => (
        <span
          key={ponto}
          aria-hidden="true"
          className={cn("rounded-full bg-janela-ponto", estilo.ponto)}
        />
      ))}
      {children}
    </div>
  )
}

function Print({
  print,
  sizes,
  preload,
}: {
  print: Imagem
  sizes: string
  preload?: boolean
}) {
  return (
    <Image
      src={print.src}
      alt={print.alt}
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      placeholder="blur"
      className="block aspect-16/10 h-auto w-full bg-grafite object-cover object-top"
    />
  )
}
