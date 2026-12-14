"use client"

import { useLayoutEffect } from "react"

import { apresentarLote, type Carregamento } from "./apresentacao-do-lote"
import {
  atributoDaEntrada,
  atributoDoEstado,
  timerDaEntrada,
  type MarcaDaEntrada,
} from "./marca-da-entrada"

declare global {
  interface Window {
    [timerDaEntrada]?: number
  }
}

/** A peça dispara quando ~15% dela entra na tela. */
const fracaoVisivel = 0.15

/** Tempo sem rolagem para considerar que a página assentou. */
const assentamento = 150

/**
 * Faz as peças da página inicial (os elementos com `{...peca}`) aparecerem
 * conforme a rolagem, cada uma uma vez só. Um único `IntersectionObserver`
 * entrega as peças em lotes; `apresentarLote` decide como cada uma aparece.
 * Montado só na página inicial; não renderiza nada.
 */
export function EntradaDasPecas() {
  // Layout effect: numa navegação no cliente, a marca entra antes da pintura,
  // sem mostrar as peças e escondê-las em seguida.
  useLayoutEffect(() => {
    const html = document.documentElement
    window.clearTimeout(window[timerDaEntrada])

    const marca = html.getAttribute(atributoDaEntrada) as MarcaDaEntrada | null
    if (marca === "desligada") return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // Sem marca, é uma navegação no cliente (o script do <head> só roda na
    // abertura do documento): o Next leva ao topo, salvo com âncora ou
    // restauração de rolagem.
    const carregamento: Carregamento =
      marca === "ativa" ||
      (marca === null && !location.hash && window.scrollY === 0)
        ? "topo"
        : "rolado"
    if (carregamento === "topo") html.setAttribute(atributoDaEntrada, "ativa")

    const observador = new IntersectionObserver(
      (entradas) => {
        const lote = entradas
          .filter((entrada) => entrada.isIntersecting)
          .map((entrada) => entrada.target as HTMLElement)
        apresentar(lote, carregamento, false)
        for (const elemento of lote) observador.unobserve(elemento)
      },
      { threshold: fracaoVisivel }
    )
    const observarPendentes = () => {
      for (const elemento of pecasPendentes()) observador.observe(elemento)
    }

    let cancelarEspera = () => {}
    if (carregamento === "topo") {
      observarPendentes()
    } else {
      // Aberta já rolada: espera a rolagem assentar (a ida até a âncora pode
      // ser suave), mostra pronto o que está à vista ou acima e só então
      // esconde o resto, que está fora da tela, até ele entrar.
      cancelarEspera = quandoARolagemAssentar(() => {
        apresentar(
          pecasPendentes().filter(
            (elemento) =>
              elemento.getBoundingClientRect().top < window.innerHeight
          ),
          carregamento,
          true
        )
        html.setAttribute(atributoDaEntrada, "ativa")
        observarPendentes()
      })
    }

    return () => {
      cancelarEspera()
      observador.disconnect()
      if (html.getAttribute(atributoDaEntrada) !== "desligada") {
        html.removeAttribute(atributoDaEntrada)
      }
    }
  }, [])

  return null
}

function pecasPendentes() {
  return [
    ...document.querySelectorAll<HTMLElement>(
      `[data-peca]:not([${atributoDoEstado}])`
    ),
  ]
}

/**
 * Aplica a cada peça do lote, na ordem do documento, o que `apresentarLote`
 * decidir.
 */
function apresentar(
  lote: HTMLElement[],
  carregamento: Carregamento,
  aVistaNoCarregamento: boolean
) {
  const ordenado = [...lote].sort(naOrdemDoDocumento)
  const apresentacoes = apresentarLote(
    ordenado.map(() => ({ aVistaNoCarregamento })),
    carregamento
  )
  ordenado.forEach((elemento, indice) => {
    const apresentacao = apresentacoes[indice]
    if (apresentacao.tipo === "anima") {
      elemento.style.setProperty(
        "--posicao-na-cascata",
        String(apresentacao.posicaoNaCascata)
      )
    }
    elemento.setAttribute(
      atributoDoEstado,
      apresentacao.tipo === "pronta" ? "pronta" : "entrando"
    )
  })
}

/**
 * Chama `callback` quando a página passa `assentamento` ms sem rolar.
 * Devolve uma função que cancela a espera.
 */
function quandoARolagemAssentar(callback: () => void) {
  let timer = window.setTimeout(assentou, assentamento)
  function assentou() {
    window.removeEventListener("scroll", adiar)
    callback()
  }
  function adiar() {
    window.clearTimeout(timer)
    timer = window.setTimeout(assentou, assentamento)
  }
  window.addEventListener("scroll", adiar, { passive: true })
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener("scroll", adiar)
  }
}

function naOrdemDoDocumento(a: Node, b: Node) {
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
    ? -1
    : 1
}
