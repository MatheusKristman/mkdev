import Image from "next/image"

import { site } from "@/content/site"
import { apresentacao, expectativas } from "@/content/sobre"

/** Seção "04 — Sobre": foto, apresentação e a lista "O que você pode esperar". */
export function Sobre() {
  const { foto } = site.sobre

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="border-t border-linha bg-noir-faixa px-[clamp(20px,4vw,48px)] py-30"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-16">
        {/* O quadro 4:5 reserva o espaço da foto antes de ela carregar. */}
        <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden border border-borda-print bg-grafite">
          <Image
            src={foto.src}
            alt={foto.alt}
            fill
            sizes="(min-width: 540px) 460px, calc(100vw - 40px)"
            placeholder="blur"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase">
            04 — Sobre
          </p>
          <h2
            id="sobre-titulo"
            className="text-[clamp(36px,4.4vw,56px)] leading-[1.08] font-light tracking-[-0.03em]"
          >
            Eu sou{" "}
            <em className="font-serif font-normal text-feixe-suave italic">
              {site.nome}.
            </em>
          </h2>
          <p className="text-[17px] leading-[1.7] font-normal text-pretty text-nevoa">
            {apresentacao}
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <p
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
