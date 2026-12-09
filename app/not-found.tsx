import type { Metadata } from "next"
import Link from "next/link"

import { Brilho } from "@/components/site/brilho"

export const metadata: Metadata = {
  title: "Página não encontrada",
}

/** 404 para qualquer endereço inexistente, com caminho de volta ao início. */
export default function NaoEncontrada() {
  return (
    <div className="relative overflow-x-clip px-[clamp(20px,4vw,48px)] pt-30 pb-40">
      <Brilho className="top-10 h-[600px] w-[900px]" />

      <div className="relative mx-auto flex max-w-[720px] flex-col items-center gap-6 text-center">
        <span
          aria-hidden="true"
          className="font-serif text-[clamp(120px,18vw,220px)] leading-[0.9] tracking-[-0.02em] text-feixe-suave italic [text-shadow:0_0_60px_var(--feixe-brilho)]"
        >
          404
        </span>

        <h1 className="text-[clamp(36px,4.4vw,56px)] leading-[1.08] font-light tracking-[-0.03em] text-balance">
          Esta página{" "}
          <em className="font-serif font-normal text-feixe-suave italic">
            não existe.
          </em>
        </h1>

        <p className="max-w-[480px] text-lg leading-[1.6] font-normal text-pretty text-nevoa">
          O endereço pode ter mudado ou foi digitado com algum erro. Mas o resto
          do site está aqui.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-luz px-7 text-base leading-[normal] font-medium text-noir shadow-[0_0_40px_var(--feixe-brilho)] transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  )
}
