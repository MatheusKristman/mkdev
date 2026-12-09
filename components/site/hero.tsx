import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { site } from "@/content/site"

import { Brilho } from "./brilho"
import { MockupDoHero } from "./mockup-do-hero"
import { linkDeContato } from "./navegacao"

/** Topo da página inicial: selo, título, chamada, CTA e o mockup com os prints. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative overflow-x-clip px-[clamp(20px,4vw,48px)] pt-22 pb-24"
    >
      <Brilho className="top-[-280px] h-[760px] w-[1100px]" />

      <div className="relative z-2 mx-auto flex max-w-[1200px] flex-col items-center gap-7 text-center">
        <p className="flex items-center gap-2.5 text-sm leading-[normal] font-normal text-nevoa-clara">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-feixe shadow-[0_0_10px_var(--feixe)]"
          />
          Disponível para novos projetos
        </p>

        <h1
          id="hero-titulo"
          className="text-[clamp(48px,7vw,104px)] leading-[0.98] font-light tracking-[-0.045em] text-balance"
        >
          Transformo ideias em
          <em className="block font-serif font-normal tracking-[-0.015em] text-feixe-suave italic [text-shadow:0_0_40px_var(--feixe-brilho)]">
            soluções que funcionam.
          </em>
        </h1>

        <p className="max-w-[560px] text-lg leading-[1.6] font-normal text-pretty text-nevoa">
          Sites e sistemas que tiram projetos do papel, acabam com tarefas
          manuais e deixam o dia a dia do seu negócio mais simples. Com
          atendimento direto e sem complicação.
        </p>

        <div className="pt-2">
          <Link
            href={linkDeContato.href}
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-luz px-7 text-base leading-[normal] font-medium text-noir shadow-[0_0_40px_var(--feixe-brilho)] transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
          >
            Solicitar orçamento
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <MockupDoHero {...site.hero} />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-feixe to-transparent"
      />
    </section>
  )
}
