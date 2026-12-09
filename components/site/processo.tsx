import { CabecalhoDaSecao } from "./cabecalho-da-secao"

const etapas = [
  {
    titulo: "Conversa e diagnóstico",
    descricao:
      "Entendo o seu negócio, o público e o que o projeto precisa resolver.",
  },
  {
    titulo: "Proposta e escopo",
    descricao:
      "Você recebe escopo, prazo e investimento por escrito, antes de qualquer linha de código.",
  },
  {
    titulo: "Design e desenvolvimento",
    descricao:
      "Construo em etapas, com prévias para você acompanhar e ajustar no caminho.",
  },
  {
    titulo: "Entrega e suporte",
    descricao:
      "Publicação, orientação de uso e acompanhamento após o lançamento.",
  },
]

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
            <li
              key={etapa.titulo}
              className="relative flex flex-col gap-3.5 border-t border-linha-etapa pt-6"
            >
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
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
