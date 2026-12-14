import { ArrowRight } from "lucide-react"

import { servicos } from "@/content/servicos"

import { CabecalhoDaSecao } from "./cabecalho-da-secao"
import { peca } from "./marca-da-entrada"
import { linkDeContato } from "./navegacao"

/** Seção "01 — Serviços": a grade dos 5 Serviços e o atalho para o contato. */
export function Servicos() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="px-[clamp(20px,4vw,48px)] py-30"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <CabecalhoDaSecao
          id="servicos-titulo"
          rotulo="01 — Serviços"
          titulo="O que eu"
          enfase="construo"
          apoio="Cada projeto começa pelo objetivo do seu negócio — a tecnologia vem depois, escolhida para servir a ele."
        />

        {/*
          * As linhas da grade são o fundo aparecendo pelo gap de 1px. Os
          * fundos das células ficam parados; só o conteúdo de cada uma entra.
          */}
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-px border border-grade bg-grade">
          {servicos.map((servico, indice) => (
            <li key={servico.id} className="bg-noir px-8 pt-9 pb-10">
              <div {...peca} className="flex flex-col gap-3.5">
                <span
                  aria-hidden="true"
                  className="text-[13px] leading-[normal] font-medium text-feixe"
                >
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl leading-[normal] font-normal tracking-[-0.02em]">
                  {servico.nome}
                </h3>
                <p className="text-[15px] leading-[1.6] font-normal text-nevoa">
                  {servico.descricao}
                </p>
              </div>
            </li>
          ))}

          {/*
            * A peça é um invólucro, e não o link, para a transição da entrada
            * não brigar com a da cor do link.
            */}
          <li className="flex bg-noir-elevado">
            <div {...peca} className="flex flex-1">
              <a
                href={linkDeContato.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col justify-between gap-6 px-8 pt-9 pb-10 text-luz transition-colors hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset motion-reduce:transition-none"
              >
                <span className="font-serif text-[28px] leading-[1.2] font-normal italic">
                  Não sabe qual se encaixa no seu caso?
                </span>
                <span className="flex items-center gap-2.5 text-[15px] leading-[normal] font-medium">
                  Conte sua ideia
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={1.5}
                  />
                </span>
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
