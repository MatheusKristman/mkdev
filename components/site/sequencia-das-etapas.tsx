"use client"

import { useLayoutEffect } from "react"

import {
  decidirLinhasDasEtapas,
  type EntradaDaEtapa,
  type RitmoDasLinhas,
} from "./linhas-das-etapas"
import { atributoDaEtapa, atributoDaLinha } from "./marca-das-etapas"
import {
  atributoDaPeca,
  atributoDoEstado,
  type EstadoDaPeca,
} from "./marca-da-entrada"
import { msDoTempoDoCss } from "./tempo-do-css"

/**
 * Faz as linhas das Etapas do Processo encherem uma por vez, 01 → 04,
 * conforme as peças delas entram (`EntradaDasPecas`). Só observa o estado
 * que a entrada das peças põe em cada peça, sem mudá-lo: a cada mudança,
 * `decidirLinhasDasEtapas` diz o que cada linha faz. Sem a entrada das peças
 * ativa (sem JS, movimento reduzido), o CSS mostra as linhas acesas.
 * Não renderiza nada.
 */
export function SequenciaDasEtapas() {
  // Layout effect, montado antes do `EntradaDasPecas` (que vem depois na
  // página): já observa as peças quando elas recebem o estado.
  useLayoutEffect(() => {
    const itens = [
      ...document.querySelectorAll<HTMLElement>(`[${atributoDaEtapa}]`),
    ]
    const pecas = itens.map((item) =>
      item.querySelector<HTMLElement>(`[${atributoDaPeca}]`)
    )
    const ritmo = ritmoDoTema()
    const entradas: EntradaDaEtapa[] = itens.map(() => ({
      estado: "pendente",
    }))
    const acompanhadas = new Set<number>()
    let montado = true

    const aplicar = () => {
      const linhas = decidirLinhasDasEtapas(entradas, ritmo)
      itens.forEach((item, indice) => {
        const linha = linhas[indice]
        // A linha que já acendeu ou começou a encher não muda mais.
        if (linha.tipo === "espera" || item.hasAttribute(atributoDaLinha)) {
          return
        }
        if (linha.tipo === "enche") {
          const esperaEmMs = Math.max(0, linha.inicioEmMs - performance.now())
          item.style.setProperty("--espera-do-preenchimento", `${esperaEmMs}ms`)
        }
        item.setAttribute(atributoDaLinha, linha.tipo)
      })
    }

    /** Lê o estado da peça da Etapa e, se ela começou a entrar, espera o fim. */
    const acompanhar = (indice: number) => {
      const peca = pecas[indice]
      if (!peca || acompanhadas.has(indice)) return
      const estado = peca.getAttribute(atributoDoEstado) as EstadoDaPeca | null
      if (estado) acompanhadas.add(indice)
      if (estado === "pronta") {
        entradas[indice] = { estado: "pronta" }
        aplicar()
      } else if (estado === "entrando") {
        void fimDaEntrada(peca).then((fimDaEntradaEmMs) => {
          if (!montado) return
          entradas[indice] = { estado: "entrou", fimDaEntradaEmMs }
          aplicar()
        })
      }
    }

    const observador = new MutationObserver((mudancas) => {
      for (const mudanca of mudancas) {
        acompanhar(pecas.indexOf(mudanca.target as HTMLElement))
      }
    })
    pecas.forEach((peca, indice) => {
      if (!peca) return
      observador.observe(peca, { attributeFilter: [atributoDoEstado] })
      acompanhar(indice)
    })

    return () => {
      montado = false
      observador.disconnect()
    }
  }, [])

  return null
}

/**
 * Quando a entrada da peça termina (fim da transição de fade e subida), na
 * escala de `performance.now()`. Consultar as animações aplica o estado novo,
 * então as transições dele já aparecem; sem nenhuma, a peça já está no lugar.
 * Uma transição cancelada (nada a cancela hoje) conta como terminada ali.
 */
async function fimDaEntrada(peca: HTMLElement) {
  const transicoes = peca
    .getAnimations()
    .filter((animacao) => animacao instanceof CSSTransition)
  await Promise.allSettled(transicoes.map((transicao) => transicao.finished))
  return performance.now()
}

/** Os tempos da sequência, lidos do tema em vez de repetidos aqui. */
function ritmoDoTema(): RitmoDasLinhas {
  const estilo = getComputedStyle(document.documentElement)
  return {
    duracaoDoPreenchimentoEmMs: msDoTempoDoCss(
      estilo.getPropertyValue("--duracao-do-preenchimento-da-etapa")
    ),
    pausaEntreEtapasEmMs: msDoTempoDoCss(
      estilo.getPropertyValue("--pausa-entre-etapas")
    ),
  }
}
