"use client"

import Link from "next/link"
import type { ComponentProps, MouseEvent } from "react"

import { secaoJaNaUrl } from "./navegacao"

/**
 * Rola até a seção do link quando a URL já está nela, caso em que o Next não
 * faz nada. Usa o `scroll-behavior` e o `scroll-padding-top` do CSS, como a
 * navegação normal. Devolve `false` quando a navegação fica com o Next.
 */
export function rolarSeJaEstiverNaSecao(href: string): boolean {
  const id = secaoJaNaUrl(href, window.location)
  if (!id) return false
  document.getElementById(id)?.scrollIntoView()
  return true
}

/**
 * Link do menu para uma seção da página inicial ("/#secao"). Leva até a seção
 * a cada clique, mesmo que a URL já esteja nela.
 */
export function LinkDaSecao({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onClick"> & { href: string }) {
  function aoClicar(evento: MouseEvent<HTMLAnchorElement>) {
    // Cliques com tecla modificadora (nova aba etc.) seguem o padrão.
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) {
      return
    }
    if (rolarSeJaEstiverNaSecao(href)) evento.preventDefault()
  }

  return <Link href={href} onClick={aoClicar} {...props} />
}
