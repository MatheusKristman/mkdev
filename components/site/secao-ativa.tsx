"use client"

import { usePathname } from "next/navigation"
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

import { escolherSecaoAtiva, idDaSecao, linksDasSecoes } from "./navegacao"

// Linha de ativação: uma faixa fina a ~35% da altura da tela. A seção ativa é
// a que cruza essa faixa.
const linhaDeAtivacao = "-35% 0px -64% 0px"

const SecaoAtivaContext = createContext<string | null>(null)

/** Id da seção da página inicial em que o visitante está, ou `null`. */
export function useSecaoAtiva() {
  return useContext(SecaoAtivaContext)
}

/**
 * Acompanha a rolagem da página inicial e informa qual seção do menu está
 * ativa. Fora da página inicial não observa nada e nenhuma seção fica ativa.
 * Só lê a rolagem: não mexe na URL nem no histórico.
 */
export function SecaoAtivaProvider({ children }: { children: ReactNode }) {
  const naInicial = usePathname() === "/"
  const [secaoAtiva, setSecaoAtiva] = useState<string | null>(null)

  useEffect(() => {
    if (!naInicial) return

    const secoes = linksDasSecoes
      .map((link) => document.getElementById(idDaSecao(link.href)))
      .filter((secao) => secao !== null)
    const cruzando = new Set<string>()

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) cruzando.add(entrada.target.id)
          else cruzando.delete(entrada.target.id)
        }
        setSecaoAtiva(escolherSecaoAtiva([...cruzando], linksDasSecoes))
      },
      { rootMargin: linhaDeAtivacao }
    )
    for (const secao of secoes) observador.observe(secao)

    return () => {
      observador.disconnect()
      setSecaoAtiva(null)
    }
  }, [naInicial])

  return (
    <SecaoAtivaContext value={naInicial ? secaoAtiva : null}>
      {children}
    </SecaoAtivaContext>
  )
}

/** Pontinho `feixe` com brilho, o mesmo do selo do Hero, ao lado do link ativo. */
export function PontoDaSecaoAtiva() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-1/2 -left-3.5 size-[7px] -translate-y-1/2 rounded-full bg-feixe shadow-[0_0_10px_var(--feixe)]"
    />
  )
}
