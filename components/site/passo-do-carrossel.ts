"use client"

import { type RefObject, useEffect, useState } from "react"

/** Quanto cada Print do hero fica parado no centro. */
const pausaNoCentro = 4000

/** Duração da troca; casa com `--duracao-da-troca` em app/globals.css. */
const duracaoDaTroca = 800

/**
 * Prefixo dos keyframes de entrada do mockup (`entrada-da-*` em
 * app/globals.css). Só esses são esperados: outra animação no mockup, se for
 * infinita, nunca terminaria e travaria o carrossel.
 */
const prefixoDaEntrada = "entrada-"

/**
 * O carrossel gira no desktop e no mobile (lá como crossfade), só sem
 * movimento reduzido. Com movimento reduzido o passo fica parado.
 */
const midiaDoCarrossel = "(prefers-reduced-motion: no-preference)"

/**
 * Passo atual do carrossel do mockup do hero. Começa em 0, avança 4s depois
 * do fim da entrada e depois a cada 4s de pausa mais a troca. Para quando
 * `alvo` sai da viewport, a aba fica oculta ou a mídia deixa de valer, e
 * retoma com o tempo que faltava.
 *
 * A entrada é de CSS e existe desde a primeira pintura (com atraso, para
 * começar junto com o CTA do hero), antes deste efeito rodar, então em vez de
 * repetir a duração e o atraso dela aqui o hook espera as animações de
 * entrada que estão em `alvo` ao montar. Se a hidratação chega depois
 * do fim da entrada, não há o que esperar e os 4s contam da montagem.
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
    let entradaTerminou = false
    let desmontado = false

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
      if (entradaTerminou && naViewport && !document.hidden && midia.matches)
        agendar()
      else parar()
    }

    const observador = new IntersectionObserver(([entrada]) => {
      naViewport = entrada.isIntersecting
      atualizar()
    })
    observador.observe(elemento)
    document.addEventListener("visibilitychange", atualizar)
    midia.addEventListener("change", atualizar)

    // `allSettled`: uma animação cancelada (a mídia mudou no meio) também
    // libera o carrossel.
    const entrada = elemento
      .getAnimations({ subtree: true })
      .filter(
        (animacao) =>
          animacao instanceof CSSAnimation &&
          animacao.animationName.startsWith(prefixoDaEntrada)
      )
    Promise.allSettled(entrada.map((animacao) => animacao.finished)).then(() => {
      if (desmontado) return
      entradaTerminou = true
      atualizar()
    })

    return () => {
      desmontado = true
      observador.disconnect()
      document.removeEventListener("visibilitychange", atualizar)
      midia.removeEventListener("change", atualizar)
      if (timer !== undefined) clearTimeout(timer)
    }
  }, [alvo])

  return passo
}
