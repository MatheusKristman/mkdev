import { Lock } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"

import type { ConfiguracaoDoSite, PrintDoHero } from "@/content/site"
import { cn } from "@/lib/utils"

import { Brilho } from "./brilho"


/**
 * Três janelas de navegador com os Prints do hero: a central, com cadeado e o
 * domínio do print na barra, e duas laterais esmaecidas e rotacionadas, que
 * somem abaixo de 760px. A ordem dos prints está em `ConfiguracaoDoSite`.
 */
export function MockupDoHero({ prints }: ConfiguracaoDoSite["hero"]) {
  const [central, direita, esquerda] = prints

  return (
    <div className="relative mx-auto mt-18 max-w-[1240px] janelas:h-[540px]">
      <JanelaLateral lado="esquerda" print={esquerda} />
      <JanelaLateral lado="direita" print={direita} />

      <Brilho className="top-10 z-1 h-[520px] w-[800px] [--fim:75%]" />

      <div className="relative z-2 mx-auto w-[min(760px,100%)] overflow-hidden rounded-xl border border-janela-borda-destaque bg-grafite shadow-[0_40px_120px_rgb(0_0_0/0.7),0_0_0_1px_rgb(255_255_255/0.02)]">
        <BarraDaJanela tamanho="central">
          <span className="absolute left-1/2 flex h-[22px] max-w-[calc(100%-140px)] -translate-x-1/2 items-center gap-1.5 rounded-md bg-janela-endereco px-3.5 text-xs leading-[normal] font-normal text-nevoa">
            <Lock aria-hidden="true" className="size-2.5 shrink-0" strokeWidth={1.3} />
            <span className="truncate">{central.dominio}</span>
          </span>
        </BarraDaJanela>
        <Print print={central} preload />
      </div>

      {/*
        Degradê que dissolve a base das janelas no fundo do hero. Desce 160px
        além do contêiner, o pior caso do vazamento da sombra da central (40px
        de deslocamento + 120px de desfoque), que vale quando a janela encosta
        na borda, como no mobile. O noir fica cheio de 10px acima da borda
        (170px antes do fim) até 60px abaixo dela (100px antes do fim), onde a
        sombra é mais forte, e depois se desfaz junto com ela. A parte de cima
        (h-60/h-80 menos 160px) é a mesma de antes sobre as janelas. Ocupa a
        largura da viewport para as bordas laterais não recortarem o Brilho;
        quem corta o excesso é o overflow-x-clip do Hero.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 z-3 h-60 w-screen -translate-x-1/2 bg-[linear-gradient(to_bottom,transparent,var(--noir)_calc(100%-170px),var(--noir)_calc(100%-100px),transparent)] janelas:h-80"
      />
    </div>
  )
}

function JanelaLateral({
  lado,
  print,
}: {
  lado: "esquerda" | "direita"
  print: PrintDoHero
}) {
  return (
    <div
      className={cn(
        "absolute top-18 z-1 w-[46%] max-w-[560px] brightness-55 max-janelas:hidden",
        lado === "esquerda"
          ? "left-0 origin-right -rotate-[1.5deg]"
          : "right-0 origin-left rotate-[1.5deg]"
      )}
    >
      <div className="overflow-hidden rounded-[10px] border border-border bg-grafite shadow-[0_30px_80px_rgb(0_0_0/0.6)]">
        <BarraDaJanela tamanho="lateral" />
        <Print print={print} />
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

/**
 * Qualquer Print do hero pode ir para a janela central no carrossel, então
 * todos usam o `sizes` dela, para nenhuma troca mostrar uma imagem borrada.
 */
const sizesDaJanelaCentral = "(max-width: 800px) 100vw, 760px"

function Print({ print, preload }: { print: PrintDoHero; preload?: boolean }) {
  return (
    <Image
      src={print.src}
      alt={print.alt}
      sizes={sizesDaJanelaCentral}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      placeholder="blur"
      className="block aspect-16/10 h-auto w-full bg-grafite object-cover object-top"
    />
  )
}
