"use client"

import { Lock } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"

import type { ConfiguracaoDoSite, PrintDoHero } from "@/content/site"
import { cn } from "@/lib/utils"

import { Brilho } from "./brilho"
import { usePassoDoCarrossel } from "./passo-do-carrossel"
import { type PosicaoDoPrint, rotacaoDosPrints } from "./rotacao-dos-prints"

/**
 * Três janelas de navegador com os Prints do hero, que se revezam no centro
 * em carrossel. A central tem cadeado e o domínio do print na barra; no
 * desktop as laterais ficam esmaecidas e rotacionadas. Abaixo de 760px as
 * três ficam empilhadas no mesmo lugar e só a central aparece, então a troca
 * vira um crossfade. A ordem inicial dos prints está em `ConfiguracaoDoSite`.
 * Ao abrir a página as janelas entram só com CSS, junto com o CTA do hero e
 * sem esperar a hidratação, e o carrossel só começa a contar depois que a
 * entrada termina.
 */
export function MockupDoHero({ prints }: ConfiguracaoDoSite["hero"]) {
  const mockup = useRef<HTMLDivElement>(null)
  const passo = usePassoDoCarrossel(mockup)
  const { posicoes, voltandoComFade } = rotacaoDosPrints(passo)

  return (
    <div ref={mockup} className="relative mx-auto mt-18 grid max-w-[1240px] janelas:block janelas:h-[540px]">
      {prints.map((print, indice) => (
        <Janela
          key={indice}
          print={print}
          posicao={posicoes[indice]}
          voltandoComFade={voltandoComFade === indice}
          naEntrada={passo === 0}
          preload={indice === 0}
        />
      ))}

      {/*
        Depois das janelas: no desktop, acima das laterais (z-1) e abaixo da
        central (z-2). No mobile fica abaixo de todas, para a janela que sai no
        crossfade, ainda opaca sob a que entra, não aparecer com o Brilho por cima.
      */}
      <Brilho className="top-10 z-0 h-[520px] w-[800px] [--fim:75%] janelas:z-1" />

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

/**
 * Aparência da janela central, que no mobile vale para as três: lá elas só
 * diferem na opacidade.
 */
const estiloCentral = {
  moldura:
    "rounded-xl border-janela-borda-destaque shadow-[0_40px_120px_rgb(0_0_0/0.7),0_0_0_1px_rgb(255_255_255/0.02)]",
  barra: "h-[38px] px-4",
  ponto: "size-2.5",
}

/**
 * O que as duas janelas laterais têm em comum; muda só o lado. Todo o visual
 * lateral é só do desktop (`janelas:`). No mobile a lateral fica invisível
 * atrás da central.
 */
const estiloLateral = {
  janela:
    "z-1 max-janelas:opacity-0 janelas:top-18 janelas:w-[min(46%,560px)] janelas:brightness-55",
  moldura: cn(
    estiloCentral.moldura,
    "janelas:rounded-[10px] janelas:border-border janelas:shadow-[0_30px_80px_rgb(0_0_0/0.6)]"
  ),
  barra: cn(estiloCentral.barra, "janelas:h-[34px] janelas:px-3.5"),
  ponto: cn(estiloCentral.ponto, "janelas:size-[9px]"),
}

/**
 * Estilo de cada posição. No desktop todas as janelas são absolutas e só
 * usam `left`, `top`, `width`, `rotate` e `filter`, para a troca
 * interpolar entre os estilos. No mobile as três ocupam a mesma célula do
 * grid, sem `left`, `top` nem `width` (ficam `auto`), e só a central é opaca.
 * Como nada disso interpola a partir de `auto`, cruzar o breakpoint ao
 * redimensionar não faz as janelas deslizarem. Indo para o desktop, as
 * laterais aparecem e se assentam (rotação, brilho e moldura) em uma troca;
 * indo para o mobile, esmaecem atrás da central.
 */
const estilosDaJanela = {
  centro: {
    ...estiloCentral,
    entrada: "motion-safe:animate-entrada-da-central",
    janela:
      "z-2 janelas:top-0 janelas:left-[calc(50%-min(760px,100%)/2)] janelas:w-[min(760px,100%)] janelas:rotate-0 janelas:brightness-100",
  },
  esquerda: {
    ...estiloLateral,
    entrada: "motion-safe:janelas:animate-entrada-da-esquerda",
    janela: cn(
      estiloLateral.janela,
      // A que sai do centro vai para a esquerda (`rotacaoDosPrints`). No
      // crossfade ela fica opaca sob a que entra e some de uma vez no fim, para
      // o fundo não aparecer no meio da troca.
      "max-janelas:[transition-delay:var(--duracao-da-troca)] max-janelas:duration-0",
      "janelas:left-0 janelas:origin-right janelas:-rotate-[1.5deg]"
    ),
  },
  direita: {
    ...estiloLateral,
    entrada: "motion-safe:janelas:animate-entrada-da-direita",
    janela: cn(
      estiloLateral.janela,
      "janelas:left-[calc(100%-min(46%,560px))] janelas:origin-left janelas:rotate-[1.5deg]"
    ),
  },
} satisfies Record<PosicaoDoPrint, Record<string, string>>

/** `--duracao-da-troca` (globals.css) casa com `duracaoDaTroca` em `passo-do-carrossel.ts`. */
const troca =
  "duration-(--duracao-da-troca) ease-in-out motion-reduce:transition-none"

function Janela({
  print,
  posicao,
  voltandoComFade,
  naEntrada,
  preload,
}: {
  print: PrintDoHero
  posicao: PosicaoDoPrint
  voltandoComFade: boolean
  /** Passo 0: a janela faz a entrada da sua posição (globals.css). */
  naEntrada: boolean
  preload: boolean
}) {
  const estilo = estilosDaJanela[posicao]
  const noCentro = posicao === "centro"

  return (
    <div
      className={cn(
        "relative [grid-area:1/1] janelas:absolute",
        // No mobile só a opacidade anima (o crossfade); no desktop, o resto.
        "transition-opacity janelas:transition-[left,top,width,rotate,filter,transform-origin]",
        // A que volta some à esquerda e, no meio da troca (já invisível), salta
        // para a direita, em vez de deslizar por trás da central. Sem
        // `delay-*`: o tw-animate-css faz ele atrasar também o fade. O salto
        // cai no meio da troca, no pico do `volta-com-fade` (globals.css).
        voltandoComFade
          ? "animate-volta-com-fade duration-0 [transition-delay:calc(var(--duracao-da-troca)/2)] motion-reduce:transition-none motion-reduce:animate-none"
          : troca,
        // Só no passo 0: preso à posição, a janela que chega ao centro
        // repetiria a entrada. Sai antes do primeiro avanço, já terminada, e
        // por isso não deixa salto. No mobile as laterais não entram.
        naEntrada && estilo.entrada,
        estilo.janela
      )}
    >
      <div
        className={cn(
          "overflow-hidden border bg-grafite transition-[border-radius,border-color,box-shadow]",
          troca,
          estilo.moldura
        )}
      >
        <div
          className={cn(
            "relative flex items-center gap-1.5 border-b border-janela-divisoria bg-janela-barra transition-[height,padding]",
            troca,
            estilo.barra
          )}
        >
          {[0, 1, 2].map((ponto) => (
            <span
              key={ponto}
              aria-hidden="true"
              className={cn(
                "rounded-full bg-janela-ponto transition-[width,height]",
                troca,
                estilo.ponto
              )}
            />
          ))}
          {/* Fora do centro fica invisível, e assim fora da árvore de acessibilidade. */}
          <span
            className={cn(
              "absolute left-1/2 flex h-[22px] max-w-[calc(100%-140px)] -translate-x-1/2 items-center gap-1.5 rounded-md bg-janela-endereco px-3.5 text-xs leading-[normal] font-normal text-nevoa transition-[opacity,visibility]",
              troca,
              !noCentro && "invisible opacity-0"
            )}
          >
            <Lock aria-hidden="true" className="size-2.5 shrink-0" strokeWidth={1.3} />
            <span className="truncate">{print.dominio}</span>
          </span>
        </div>
        <Print print={print} preload={preload} />
      </div>
    </div>
  )
}

/**
 * Qualquer Print do hero pode ir para a janela central no carrossel, então
 * todos usam o `sizes` dela, para nenhuma troca mostrar uma imagem borrada.
 */
const sizesDaJanelaCentral = "(max-width: 800px) 100vw, 760px"

function Print({ print, preload }: { print: PrintDoHero; preload: boolean }) {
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
