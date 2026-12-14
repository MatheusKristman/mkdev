import { organizarProjetos } from "@/content/organizar-projetos"
import { type Projeto, projetos } from "@/content/projetos"
import { cn } from "@/lib/utils"

import { CabecalhoDaSecao } from "./cabecalho-da-secao"
import { CardDoProjeto, CardDoProjetoEmDestaque } from "./card-do-projeto"
import { peca } from "./marca-da-entrada"

/**
 * Seção "02 — Projetos". Com menos de 3 Projetos, mostra todos em 2 colunas;
 * com 3 ou mais, o Projeto em destaque no topo e os demais em grade embaixo.
 * Cada card é uma peça da entrada, inteira, na ordem do documento: o Projeto
 * em destaque antes dos demais.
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
          <Grade projetos={exibicao.projetos} className="gap-8" />
        ) : (
          <>
            <div {...peca}>
              <CardDoProjetoEmDestaque projeto={exibicao.destaque} />
            </div>
            <Grade projetos={exibicao.demais} className="gap-x-8 gap-y-14" />
          </>
        )}
      </div>
    </section>
  )
}

/**
 * Grade de cards. Usa `auto-fill` para que um Projeto sozinho ocupe uma das
 * 2 colunas em vez de se esticar pela largura toda.
 */
function Grade({
  projetos,
  className,
}: {
  projetos: readonly Projeto[]
  className: string
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-[repeat(auto-fill,minmax(min(520px,100%),1fr))]",
        className
      )}
    >
      {projetos.map((projeto) => (
        <li key={projeto.slug} {...peca}>
          <CardDoProjeto projeto={projeto} />
        </li>
      ))}
    </ul>
  )
}
