"use client"

import { useLayoutEffect } from "react"

import { type Abertura, apresentarLote } from "./apresentacao-do-lote"
import {
  atributoDaEntrada,
  atributoDaPeca,
  atributoDoEstado,
  chaveDoTimerDaEntrada,
  type MarcaDaEntrada,
} from "./marca-da-entrada"

declare global {
  interface Window {
    [chaveDoTimerDaEntrada]?: number
  }
}

/**
 * A peça dispara quando passa de uma linha a 20% da altura da tela, contando
 * de baixo: assim ela anima mais à vista, e não rente à borda de baixo. Na
 * abertura no topo, o que já está na primeira tela entra sem esperar a linha.
 */
const linhaDeDisparo = "0px 0px -20% 0px"

/**
 * Folga para considerar que a rolagem chegou ao fim da página, que cobre os
 * arredondamentos de zoom fracionário e da barra dinâmica do celular.
 */
const folgaDoFimDaPaginaEmPx = 4

/** Tempo sem rolagem para considerar que a página assentou. */
const assentamentoEmMs = 150

/**
 * Fim da sequência de texto do hero, no tema. É registrada com `@property`
 * como `<time>`, para o valor computado sair resolvido, e não como o texto
 * do `calc(...)`.
 */
const variavelDoFimDaSequenciaDoHero = "--fim-da-sequencia-do-hero"

/** Keyframes da sequência de texto do hero (`--animate-entrada-do-hero`). */
const animacaoDoTextoDoHero = "entrada-do-texto-do-hero"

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
    window.clearTimeout(window[chaveDoTimerDaEntrada])

    const marca = html.getAttribute(atributoDaEntrada) as MarcaDaEntrada | null
    if (marca === "desligada") return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // Sem marca, é uma navegação no cliente (o script do <head> só roda na
    // abertura do documento): sem âncora, o Next leva ao topo. A rolagem dele
    // roda depois deste efeito, então o `scrollY` daqui ainda pode ser o da
    // página anterior e não serve para decidir.
    const carregamento: Abertura["carregamento"] =
      marca === "ativa" || (marca === null && !location.hash)
        ? "topo"
        : "rolado"
    if (carregamento === "topo") html.setAttribute(atributoDaEntrada, "ativa")

    const inicioDoHero = inicioDaSequenciaDoHero()
    const fimDaSequenciaDoHeroEmMs = msDoTempoDoCss(
      getComputedStyle(html).getPropertyValue(variavelDoFimDaSequenciaDoHero)
    )
    const abertura = (): Abertura =>
      carregamento === "topo"
        ? {
            carregamento,
            tempoDesdeAAberturaEmMs: performance.now() - inicioDoHero,
            fimDaSequenciaDoHeroEmMs,
          }
        : { carregamento }

    const disparar = (
      lote: HTMLElement[],
      { aVistaNoCarregamento = false } = {}
    ) => {
      apresentar(lote, abertura(), { aVistaNoCarregamento })
      for (const elemento of lote) observador.unobserve(elemento)
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        // A peça pode já ter disparado pelo fim da página.
        disparar(pecasQueEntraram(entradas).filter(estaPendente))
      },
      { rootMargin: linhaDeDisparo }
    )
    // As últimas peças da página podem nunca chegar à linha de disparo numa
    // tela alta, porque a página acaba antes. No fim da rolagem, o que ainda
    // falta e está à vista entra de uma vez, em cascata.
    const noFimDaPagina = () => {
      const fim = html.scrollHeight - folgaDoFimDaPaginaEmPx
      if (window.innerHeight + window.scrollY < fim) return
      disparar(pecasPendentes().filter(estaAVistaOuAcima))
      if (pecasPendentes().length === 0) {
        window.removeEventListener("scroll", noFimDaPagina)
      }
    }
    const observarPendentes = () => {
      for (const elemento of pecasPendentes()) observador.observe(elemento)
      window.addEventListener("scroll", noFimDaPagina, { passive: true })
      noFimDaPagina()
    }

    let cancelarEspera = () => {}
    if (carregamento === "topo") {
      // Aberta no topo: o que já está na primeira tela entra junto, em
      // cascata, sem esperar a linha de disparo, para não deixar buraco, e
      // na fila depois da sequência de texto do hero. Um observer de uma
      // passada só mede isso: a primeira resposta dele já vem com a rolagem
      // real, mesmo numa navegação no cliente, em que o
      // Next só leva ao topo depois deste efeito.
      const primeiraTela = new IntersectionObserver((entradas) => {
        primeiraTela.disconnect()
        disparar(pecasQueEntraram(entradas), { aVistaNoCarregamento: true })
        observarPendentes()
      })
      for (const elemento of pecasPendentes()) primeiraTela.observe(elemento)
      cancelarEspera = () => primeiraTela.disconnect()
    } else {
      // Aberta já rolada: espera a rolagem assentar (a ida até a âncora pode
      // ser suave), mostra pronto o que está à vista ou acima e só então
      // esconde o resto, que está fora da tela, até ele entrar.
      cancelarEspera = quandoARolagemAssentar(() => {
        apresentar(pecasPendentes().filter(estaAVistaOuAcima), abertura(), {
          aVistaNoCarregamento: true,
        })
        html.setAttribute(atributoDaEntrada, "ativa")
        observarPendentes()
      })
    }

    return () => {
      cancelarEspera()
      observador.disconnect()
      window.removeEventListener("scroll", noFimDaPagina)
      if (html.getAttribute(atributoDaEntrada) !== "desligada") {
        html.removeAttribute(atributoDaEntrada)
      }
    }
  }, [])

  return null
}

function pecasQueEntraram(entradas: IntersectionObserverEntry[]) {
  return entradas
    .filter((entrada) => entrada.isIntersecting)
    .map((entrada) => entrada.target as HTMLElement)
}

/** A peça está à vista ou acima da tela. */
function estaAVistaOuAcima(elemento: HTMLElement) {
  return elemento.getBoundingClientRect().top < window.innerHeight
}

/** A peça ainda não apareceu: nem entrou, nem foi mostrada pronta. */
function estaPendente(elemento: HTMLElement) {
  return !elemento.hasAttribute(atributoDoEstado)
}

function pecasPendentes() {
  return [
    ...document.querySelectorAll<HTMLElement>(
      `[${atributoDaPeca}]:not([${atributoDoEstado}])`
    ),
  ]
}

/**
 * Aplica a cada peça do lote, na ordem do documento, o que `apresentarLote`
 * decidir.
 */
function apresentar(
  lote: HTMLElement[],
  abertura: Abertura,
  { aVistaNoCarregamento }: { aVistaNoCarregamento: boolean }
) {
  const ordenado = [...lote].sort(naOrdemDoDocumento)
  const apresentacoes = apresentarLote(
    ordenado.map(() => ({ aVistaNoCarregamento })),
    abertura
  )
  ordenado.forEach((elemento, indice) => {
    const apresentacao = apresentacoes[indice]
    if (apresentacao.tipo === "anima") {
      elemento.style.setProperty(
        "--espera-da-entrada",
        `${apresentacao.esperaEmMs}ms`
      )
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
 * Chama `callback` quando a página passa `assentamentoEmMs` sem rolar.
 * Devolve uma função que cancela a espera.
 */
function quandoARolagemAssentar(callback: () => void) {
  let timer = window.setTimeout(assentou, assentamentoEmMs)
  function assentou() {
    window.removeEventListener("scroll", adiar)
    callback()
  }
  function adiar() {
    window.clearTimeout(timer)
    timer = window.setTimeout(assentou, assentamentoEmMs)
  }
  window.addEventListener("scroll", adiar, { passive: true })
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener("scroll", adiar)
  }
}

/**
 * Quando a sequência de texto do hero começou, na escala de
 * `performance.now()`. A entrada é de CSS e começa na primeira pintura, não
 * na hidratação: se o JS chega tarde, a espera já correu. Pendente (o hero
 * acabou de montar, numa navegação no cliente), começa agora. Sem animação
 * (ela já terminou e saiu da lista), conta da abertura do documento, e a
 * espera já passou.
 */
function inicioDaSequenciaDoHero() {
  const inicios = document
    .getAnimations()
    .filter(
      (animacao) =>
        animacao instanceof CSSAnimation &&
        animacao.animationName === animacaoDoTextoDoHero
    )
    .map((animacao) => animacao.startTime)
  if (inicios.length === 0) return 0
  if (inicios.some((inicio) => inicio === null)) return performance.now()
  return Math.min(...inicios.map(Number))
}

/**
 * Converte um `<time>` computado (`0.97s` ou `970ms`) em milissegundos. Sem
 * `@property` no navegador, o valor vem como o texto do `calc(...)`: aí não
 * há espera, e as peças só não entram na fila do hero.
 */
function msDoTempoDoCss(tempo: string) {
  const [, numero, unidade] = tempo.trim().match(/^(-?[\d.]+)(ms|s)$/) ?? []
  if (numero === undefined) return 0
  return Number(numero) * (unidade === "s" ? 1000 : 1)
}

function naOrdemDoDocumento(a: Node, b: Node) {
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
    ? -1
    : 1
}
