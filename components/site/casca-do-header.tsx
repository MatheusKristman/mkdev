"use client"

import { useSyncExternalStore, type ReactNode } from "react"

import { SecaoAtivaProvider } from "./secao-ativa"

function assinarRolagem(aoMudar: () => void) {
  window.addEventListener("scroll", aoMudar, { passive: true })
  return () => window.removeEventListener("scroll", aoMudar)
}

const saiuDoTopo = () => window.scrollY > 0
// No servidor a página está sempre no topo.
const noServidor = () => false

/**
 * O `<header>` fixo no topo, a única parte client do header: marca
 * `data-rolado` quando a página sai do topo, e o estilo dos dois estados fica
 * nas classes de quem usa. Também informa aos links qual seção está ativa.
 */
export function CascaDoHeader({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  const rolado = useSyncExternalStore(assinarRolagem, saiuDoTopo, noServidor)

  return (
    <header data-rolado={rolado ? "" : undefined} className={className}>
      <SecaoAtivaProvider>{children}</SecaoAtivaProvider>
    </header>
  )
}
