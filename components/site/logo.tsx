import Link from "next/link"

import { site } from "@/content/site"
import { cn } from "@/lib/utils"

const tamanhos = {
  header: {
    mk: "text-2xl",
    dev: "text-[26px] tracking-[-0.01em]",
    cursor: "w-3 shadow-[0_0_10px_var(--feixe),0_0_22px_var(--feixe)]",
  },
  rodape: {
    mk: "text-xl",
    dev: "text-[22px]",
    cursor: "w-2.5 shadow-[0_0_10px_var(--feixe)]",
  },
} as const

type Tamanho = keyof typeof tamanhos

// O tamanho vem antes da altura de linha no `cn`: um `text-*` depois de um
// `leading-*` faria o merge descartar o `leading-*`.

/** Logo A, "Cursor de luz": "mk" em sans, "dev" em serifa itálica e o cursor aceso. */
export function Logo({ tamanho = "header" }: { tamanho?: Tamanho }) {
  const estilo = tamanhos[tamanho]

  return (
    <span
      role="img"
      aria-label={site.marca}
      className="flex items-end gap-px text-luz"
    >
      <span
        className={cn(estilo.mk, "leading-none font-medium tracking-[-0.04em]")}
      >
        mk
      </span>
      <span className={cn(estilo.dev, "font-serif leading-[0.92] italic")}>
        dev
      </span>
      <span
        className={cn("mb-[3px] ml-[3px] block h-0.5 bg-feixe", estilo.cursor)}
      />
    </span>
  )
}

/** Logo que leva à página inicial, como no header e no rodapé. */
export function LogoComLink({ tamanho }: { tamanho?: Tamanho }) {
  return (
    <Link href="/" aria-label={`${site.marca} — início`} className="flex">
      <Logo tamanho={tamanho} />
    </Link>
  )
}
