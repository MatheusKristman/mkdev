import { etapas } from "@/content/processo"

import { CabecalhoDaSecao } from "./cabecalho-da-secao"
import { peca } from "./marca-da-entrada"
import {
  etapa as marcaDaEtapa,
  numeroDaEtapa,
  preenchimentoDaEtapa,
} from "./marca-das-etapas"
import { SequenciaDasEtapas } from "./sequencia-das-etapas"

/**
 * Seção "03 — Processo": as 4 Etapas do trabalho, em lista ordenada. Com a
 * entrada das peças ativa, a linha de cima de cada Etapa enche de azul, uma
 * por vez, depois que a peça dela entra (`SequenciaDasEtapas`).
 */
export function Processo() {
  return (
    <section
      id="processo"
      aria-labelledby="processo-titulo"
      className="px-[clamp(20px,4vw,48px)] py-30"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14">
        <CabecalhoDaSecao
          id="processo-titulo"
          rotulo="03 — Processo"
          titulo="Como eu"
          enfase="trabalho"
        />

        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-10">
          {etapas.map((etapa, indice) => (
            <li key={etapa.titulo} {...marcaDaEtapa}>
              {/*
                * A linha de cima fica parada no `<li>`, fora da peça: o fundo
                * `linha-etapa` e, por cima, o preenchimento em `feixe`, que
                * enche da esquerda. O estado final, toda azul, é o padrão.
                */}
              <span aria-hidden="true" className="block h-px bg-linha-etapa">
                <span
                  {...preenchimentoDaEtapa}
                  className="block h-full origin-left bg-feixe"
                />
              </span>
              <div {...peca} className="flex flex-col gap-3.5 pt-6">
                <span
                  {...numeroDaEtapa}
                  aria-hidden="true"
                  className="font-serif text-[32px] leading-[normal] font-normal text-feixe-suave italic"
                >
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl leading-[normal] font-normal">
                  {etapa.titulo}
                </h3>
                <p className="text-[15px] leading-[1.6] font-normal text-nevoa">
                  {etapa.descricao}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <SequenciaDasEtapas />
      </div>
    </section>
  )
}
