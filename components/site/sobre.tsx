import { Brilho } from "@/components/site/brilho"
import { site } from "@/content/site"
import { apresentacao, expectativas } from "@/content/sobre"

import { peca } from "./marca-da-entrada"

const estiloDoRotulo =
  "relative flex justify-between text-xs leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase"

/**
 * Seção "04 — Sobre": monograma, apresentação e a lista "O que você pode esperar".
 * Peças da entrada, na ordem do documento: o conteúdo do monograma e, logo em
 * seguida, o rótulo "04 — Sobre"; depois o título, a apresentação, "O que você
 * pode esperar" e cada item.
 */
export function Sobre() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="border-t border-linha bg-noir-faixa px-[clamp(20px,4vw,48px)] py-30"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-16">
        <Monograma />

        <div className="flex flex-col gap-6">
          <p
            {...peca}
            className="text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase"
          >
            04 — Sobre
          </p>
          <h2
            {...peca}
            id="sobre-titulo"
            className="text-[clamp(36px,4.4vw,56px)] leading-[1.08] font-light tracking-[-0.03em]"
          >
            Eu sou{" "}
            <em className="font-serif font-normal text-feixe-suave italic">
              {site.nome}.
            </em>
          </h2>
          <p
            {...peca}
            className="text-[17px] leading-[1.7] font-normal text-pretty text-nevoa"
          >
            {apresentacao}
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <p
              {...peca}
              id="sobre-expectativas"
              className="text-[13px] leading-[normal] font-medium text-nevoa-escura"
            >
              O que você pode esperar
            </p>
            <ul
              aria-labelledby="sobre-expectativas"
              className="flex flex-col gap-3.5"
            >
              {expectativas.map((item) => (
                <li
                  {...peca}
                  key={item}
                  className="flex items-center gap-3 text-base leading-[normal] font-normal"
                >
                  <IconeDeCheck />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Quadro 4:5 com o monograma "mk" e o cursor aceso sobre o brilho do Feixe.
 * O "mk" encolhe com a largura do quadro (`cqi`) para não ser cortado no celular.
 * O quadro (borda, fundo e brilho) fica parado; só o conteúdo é peça da entrada.
 */
function Monograma() {
  return (
    <div
      role="img"
      aria-label="Monograma MK"
      className="@container relative flex aspect-[4/5] w-full max-w-[460px] flex-col justify-between overflow-hidden border border-borda-print bg-noir p-7"
    >
      <Brilho className="top-1/2 size-[520px] -translate-y-1/2 [--fim:70%]" />
      <div {...peca} className="relative flex flex-1 flex-col justify-between">
        <div className={estiloDoRotulo}>
          <span>{site.marca}</span>
          <span>{site.nome}</span>
        </div>
        <div className="relative flex items-end justify-center gap-1.5">
          <span className="font-serif text-[min(240px,60cqi)] leading-[0.8] font-normal tracking-[-0.03em] text-luz italic">
            mk
          </span>
          <span className="mb-[18px] block h-1.5 w-14 shrink-0 bg-feixe shadow-[0_0_16px_var(--feixe),0_0_40px_var(--feixe)]" />
        </div>
        <div className={estiloDoRotulo}>
          <span>Sites e sistemas</span>
          <span>Desenvolvedor</span>
        </div>
      </div>
    </div>
  )
}

/** Check do artboard: o traço difere do `Check` do Lucide. Decorativo. */
function IconeDeCheck() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[18px] shrink-0 text-feixe"
    >
      <path d="M3.5 9.5l3.5 3.5 7.5-8" />
    </svg>
  )
}
