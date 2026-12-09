import { ArrowRight } from "lucide-react"
import Image from "next/image"

import type { Projeto } from "@/content/projetos"
import { nomeDoServico } from "@/content/servicos"
import { cn } from "@/lib/utils"

import { DialogDoProjeto } from "./dialog-do-projeto"

/**
 * Card de um Projeto na grade: capa, nome, "Serviço · Ano" e a frase de
 * resultado. O card inteiro é clicável pelo botão no nome (que se estende
 * sobre o card), para abrir os detalhes do Projeto.
 */
export function CardDoProjeto({ projeto }: { projeto: Projeto }) {
  return (
    <article className="group relative flex flex-col gap-5 text-luz">
      <Capa
        projeto={projeto}
        sizes="(max-width: 1120px) 100vw, 584px"
        className="aspect-16/10"
      />

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[22px] leading-[normal] font-normal tracking-[-0.02em]">
            <BotaoDoProjeto projeto={projeto} />
          </h3>
          <ServicoEAno projeto={projeto} />
        </div>
        <p className="text-[15px] leading-[1.5] font-normal text-nevoa">
          {projeto.resultado}
        </p>
      </div>
    </article>
  )
}

/**
 * Card do Projeto em destaque: capa grande à esquerda e, ao lado, o selo
 * "Em destaque", o nome, "Serviço · Ano", a frase de resultado e "Ver projeto".
 */
export function CardDoProjetoEmDestaque({ projeto }: { projeto: Projeto }) {
  return (
    <article className="group relative flex flex-wrap items-center gap-10 text-luz">
      <Capa
        projeto={projeto}
        sizes="(max-width: 960px) 100vw, 780px"
        className="aspect-16/9 flex-[2_1_min(560px,100%)]"
      />

      <div className="flex flex-[1_1_300px] flex-col gap-4.5">
        <p className="flex items-center gap-2.5 text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-clara uppercase">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-feixe shadow-[0_0_10px_var(--feixe)]"
          />
          Em destaque
        </p>
        <h3 className="text-[34px] leading-[1.1] font-light tracking-[-0.03em]">
          <BotaoDoProjeto projeto={projeto} />
        </h3>
        <ServicoEAno projeto={projeto} />
        <p className="text-base leading-[1.6] font-normal text-nevoa">
          {projeto.resultado}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-2.5 pt-2 text-[15px] leading-[normal] font-medium transition-colors group-hover:text-white motion-reduce:transition-none"
        >
          Ver projeto
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </span>
      </div>
    </article>
  )
}

/**
 * Botão com o nome do Projeto, que abre o dialog com os detalhes. O `::after`
 * cobre o card inteiro, então clicar em qualquer ponto do card aciona o botão,
 * e o foco de teclado contorna o card todo.
 */
function BotaoDoProjeto({ projeto }: { projeto: Projeto }) {
  return (
    <DialogDoProjeto projeto={projeto}>
      <button
        type="button"
        className="cursor-pointer text-left transition-colors group-hover:text-white after:absolute after:inset-0 after:rounded-sm focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-offset-8 focus-visible:after:ring-offset-noir-faixa motion-reduce:transition-none"
      >
        {projeto.nome}
      </button>
    </DialogDoProjeto>
  )
}

function ServicoEAno({ projeto }: { projeto: Projeto }) {
  return (
    <p className="shrink-0 text-sm leading-[normal] font-normal text-nevoa-escura">
      {nomeDoServico(projeto.servico)} · {projeto.ano}
    </p>
  )
}

function Capa({
  projeto,
  sizes,
  className,
}: {
  projeto: Projeto
  sizes: string
  className: string
}) {
  const [capa] = projeto.fotos

  return (
    <Image
      src={capa.src}
      alt={capa.alt}
      sizes={sizes}
      placeholder="blur"
      // Pelo `style`, e não por classe: o `next/image` lê o `objectFit` daqui
      // para ajustar o placeholder borrado ao mesmo enquadramento da imagem.
      style={{ objectFit: "contain" }}
      className={cn(
        "block h-auto w-full min-w-0 border border-borda-print bg-grafite",
        className
      )}
    />
  )
}
