import type { ReactNode } from "react"

import { organizarProjetos } from "@/content/organizar-projetos"
import { projetos } from "@/content/projetos"
import { cn } from "@/lib/utils"

import { CabecalhoDaSecao } from "./cabecalho-da-secao"
import { CardDoProjeto, CardDoProjetoEmDestaque } from "./card-do-projeto"

/**
 * Seção "02 — Projetos". Com menos de 3 Projetos, mostra todos em 2 colunas;
 * com 3 ou mais, o Projeto em destaque no topo e os demais em grade embaixo.
 */
export function Projetos() {
  const exibicao = organizarProjetos(projetos)

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="border-y border-linha bg-noir-faixa px-[clamp(20px,4vw,48px)] py-30"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <CabecalhoDaSecao
          id="projetos-titulo"
          rotulo="02 — Projetos"
          titulo="O que já"
          enfase="construí"
        />

        {exibicao.layout === "duas-colunas" ? (
          <Grade className="gap-8">
            {exibicao.projetos.map((projeto) => (
              <li key={projeto.slug}>
                <CardDoProjeto projeto={projeto} />
              </li>
            ))}
          </Grade>
        ) : (
          <>
            <CardDoProjetoEmDestaque projeto={exibicao.destaque} />
            <Grade className="gap-x-8 gap-y-14">
              {exibicao.demais.map((projeto) => (
                <li key={projeto.slug}>
                  <CardDoProjeto projeto={projeto} />
                </li>
              ))}
            </Grade>
          </>
        )}
      </div>
    </section>
  )
}

function Grade({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))]",
        className
      )}
    >
      {children}
    </ul>
  )
}
