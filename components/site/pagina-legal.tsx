import { formatarData } from "@/content/datas"
import type { SecaoLegal } from "@/content/paginas-legais"

import { Brilho } from "./brilho"

/**
 * Layout das páginas Termos e Privacidade: "Última atualização", título com a
 * palavra de ênfase, subtítulo e as seções numeradas na ordem recebida.
 */
export function PaginaLegal({
  titulo,
  enfase,
  subtitulo,
  atualizadoEm,
  secoes,
}: {
  titulo: string
  /** Palavra de ênfase, em serifa itálica, depois do título. */
  enfase: string
  subtitulo: string
  /** Data no formato AAAA-MM-DD. */
  atualizadoEm: string
  secoes: readonly SecaoLegal[]
}) {
  return (
    <div className="relative overflow-x-clip px-[clamp(20px,4vw,48px)] pt-20 pb-30">
      <Brilho className="top-[-300px] h-[640px] w-[1000px]" />

      <article className="relative mx-auto flex max-w-[760px] flex-col gap-7">
        <header className="flex flex-col gap-5 pb-6">
          <p className="text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase">
            Última atualização:{" "}
            <time dateTime={atualizadoEm}>{formatarData(atualizadoEm)}</time>
          </p>
          <h1 className="text-[clamp(44px,5.6vw,72px)] leading-[1.04] font-light tracking-[-0.035em]">
            {titulo}{" "}
            <em className="font-serif font-normal text-feixe-suave italic">
              {enfase}
            </em>
          </h1>
          <p className="text-lg leading-[1.6] font-normal text-nevoa">
            {subtitulo}
          </p>
        </header>

        {secoes.map((secao, indice) => {
          const numero = String(indice + 1).padStart(2, "0")
          const idDoTitulo = `secao-${numero}`

          return (
            <section
              key={secao.titulo}
              aria-labelledby={idDoTitulo}
              className="flex flex-col gap-3 border-t border-grade pt-7"
            >
              <h2
                id={idDoTitulo}
                className="flex items-baseline gap-4 text-[22px] leading-[normal] font-normal tracking-[-0.02em]"
              >
                <span className="font-serif text-[24px] leading-[normal] text-nevoa-escura italic">
                  {numero}
                </span>
                {secao.titulo}
              </h2>
              <p className="text-base leading-[1.75] font-normal text-pretty text-nevoa">
                {secao.texto}
              </p>
            </section>
          )
        })}
      </article>
    </div>
  )
}
