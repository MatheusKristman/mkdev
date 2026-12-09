"use client"

import Link from "next/link"
import type { ComponentProps, MouseEvent } from "react"

import { cn } from "@/lib/utils"

import { idDaSecao, secaoJaNaUrl } from "./navegacao"
import { PontoDaSecaoAtiva, useSecaoAtiva } from "./secao-ativa"

/**
 * Rola até a seção do link quando a URL já está nela, caso em que o Next não
 * faz nada. Usa o `scroll-behavior` e o `scroll-padding-top` do CSS, como a
 * navegação normal. Devolve `false` quando a navegação fica com o Next.
 */
export function rolarSeJaEstiverNaSecao(href: string): boolean {
  const id = secaoJaNaUrl(href, window.location)
  const secao = id ? document.getElementById(id) : null
  if (!secao) return false
  secao.scrollIntoView()
  return true
}

/** Cliques com tecla modificadora (abrir em nova aba etc.) seguem o padrão. */
function cliqueComModificador(evento: MouseEvent) {
  return evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey
}

/** Classes do link de seção ativo: texto claro, com espaço para o pontinho. */
const estiloDoLinkAtivo = "relative aria-[current=location]:text-luz"

/**
 * Link do menu para uma seção da página inicial ("/#secao"). Leva até a seção
 * a cada clique, mesmo que a URL já esteja nela, e fica destacado (texto claro,
 * pontinho `feixe` e `aria-current`) enquanto o visitante está nela.
 * `aoEscolher` substitui o clique padrão (o menu mobile navega só depois de
 * fechar).
 */
export function LinkDaSecao({
  href,
  aoEscolher,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  href: string
  aoEscolher?: (evento: MouseEvent<HTMLAnchorElement>, href: string) => void
}) {
  const ativo = useSecaoAtiva() === idDaSecao(href)

  function aoClicar(evento: MouseEvent<HTMLAnchorElement>) {
    if (cliqueComModificador(evento)) return
    if (aoEscolher) aoEscolher(evento, href)
    else if (rolarSeJaEstiverNaSecao(href)) evento.preventDefault()
  }

  return (
    <Link
      href={href}
      onClick={aoClicar}
      aria-current={ativo ? "location" : undefined}
      className={cn(estiloDoLinkAtivo, className)}
      {...props}
    >
      {ativo && <PontoDaSecaoAtiva />}
      {children}
    </Link>
  )
}
