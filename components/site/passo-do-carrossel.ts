"use client"

import { type RefObject, useEffect, useState } from "react"

/** Quanto cada Print do hero fica parado no centro. */
const pausaNoCentro = 4000

/** Duração da troca; casa com `--duracao-da-troca` em app/globals.css. */
const duracaoDaTroca = 800

/**
 * O carrossel só gira no desktop (≥ breakpoint `janelas`, os 761px de
 * `--breakpoint-janelas` em app/globals.css) e sem movimento reduzido. Fora
 * disso o passo fica parado.
 */
const midiaDoCarrossel =
  "(min-width: 761px) and (prefers-reduced-motion: no-preference)"

/**
 * Passo atual do carrossel do mockup do hero. Começa em 0, avança 4s depois
 * de montar e depois a cada 4s de pausa mais a troca. Para quando `alvo` sai
 * da viewport, a aba fica oculta ou a mídia deixa de valer, e retoma com o
 * tempo que faltava.
 */
export function usePassoDoCarrossel(alvo: RefObject<HTMLElement | null>) {
  const [passo, setPasso] = useState(0)

  useEffect(() => {
    const elemento = alvo.current
    if (!elemento) return

    const midia = window.matchMedia(midiaDoCarrossel)
    let naViewport = false
    let restante = pausaNoCentro
    let agendadoEm = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    function agendar() {
      if (timer !== undefined) return
      agendadoEm = performance.now()
      timer = setTimeout(avancar, restante)
    }

    function parar() {
      if (timer === undefined) return
      clearTimeout(timer)
      timer = undefined
      restante = Math.max(0, restante - (performance.now() - agendadoEm))
    }

    function avancar() {
      timer = undefined
      restante = pausaNoCentro + duracaoDaTroca
      setPasso((atual) => atual + 1)
      atualizar()
    }

    function atualizar() {
      if (naViewport && !document.hidden && midia.matches) agendar()
      else parar()
    }

    const observador = new IntersectionObserver(([entrada]) => {
      naViewport = entrada.isIntersecting
      atualizar()
    })
    observador.observe(elemento)
    document.addEventListener("visibilitychange", atualizar)
    midia.addEventListener("change", atualizar)

    return () => {
      observador.disconnect()
      document.removeEventListener("visibilitychange", atualizar)
      midia.removeEventListener("change", atualizar)
      if (timer !== undefined) clearTimeout(timer)
    }
  }, [alvo])

  return passo
}
