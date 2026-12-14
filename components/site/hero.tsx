import { ArrowRight } from "lucide-react"

import { chamadaDoHero, subtituloDoHero } from "@/content/hero"
import { site } from "@/content/site"

import { Brilho } from "./brilho"
import { estiloDoCtaPrincipal } from "./estilo-do-cta"
import { MockupDoHero } from "./mockup-do-hero"
import { linkDeContato } from "./navegacao"

/**
 * Topo da página inicial: selo, título, chamada, CTA e o mockup com os prints.
 * Ao abrir a página, selo, título, subtítulo e CTA entram em cascata só com
 * CSS (`--animate-entrada-do-hero` em globals.css), na ordem das posições
 * abaixo, e o mockup junto com o CTA. O Brilho e a linha de baixo ficam parados.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative overflow-x-clip px-[clamp(20px,4vw,48px)] pt-22 pb-24"
    >
      <Brilho className="top-[-280px] h-[760px] w-[1100px]" />

      <div className="relative z-2 mx-auto flex max-w-[1200px] flex-col items-center gap-7 text-center">
        <p className="flex items-center gap-2.5 motion-safe:animate-entrada-do-hero text-sm leading-[normal] font-normal text-nevoa-clara">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-feixe shadow-[0_0_10px_var(--feixe)]"
          />
          Disponível para novos projetos
        </p>

        <h1
          id="hero-titulo"
          className="[--posicao-na-cascata:1] motion-safe:animate-entrada-do-hero text-[clamp(48px,7vw,104px)] leading-[0.98] font-light tracking-[-0.045em] text-balance"
        >
          {chamadaDoHero.inicio}
          <em className="block font-serif font-normal tracking-[-0.015em] text-feixe-suave italic [text-shadow:0_0_40px_var(--feixe-brilho)]">
            {chamadaDoHero.enfase}
          </em>
        </h1>

        <p className="[--posicao-na-cascata:2] motion-safe:animate-entrada-do-hero max-w-[560px] text-lg leading-[1.6] font-normal text-pretty text-nevoa">
          {subtituloDoHero}
        </p>

        <div className="[--posicao-na-cascata:var(--posicao-do-cta-no-hero)] motion-safe:animate-entrada-do-hero pt-2">
          <a
            href={linkDeContato.href}
            target="_blank"
            rel="noopener noreferrer"
            className={estiloDoCtaPrincipal}
          >
            Solicitar orçamento
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <MockupDoHero {...site.hero} />

      {/* z-4: acima do degradê do mockup (z-3), que desce até aqui. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-4 h-px bg-linear-to-r from-transparent via-feixe to-transparent"
      />
    </section>
  )
}
