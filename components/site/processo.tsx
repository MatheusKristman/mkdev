import { etapas } from "@/content/processo"

import { CabecalhoDaSecao } from "./cabecalho-da-secao"
import { peca } from "./marca-da-entrada"

/** Seção "03 — Processo": as 4 etapas do trabalho, em lista ordenada. */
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
            <li key={etapa.titulo} className="border-t border-linha-etapa">
              {/*
                * A linha de cima fica parada no `<li>`; a peça é o conteúdo
                * da etapa, com o traço aceso da primeira, que se sobrepõe à
                * linha.
                */}
              <div {...peca} className="relative flex flex-col gap-3.5 pt-6">
                {indice === 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-px left-0 h-px w-12 bg-feixe shadow-[0_0_10px_var(--feixe)]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="font-serif text-[32px] leading-[normal] font-normal text-nevoa-escura italic"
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
      </div>
    </section>
  )
}
