/**
 * Como a página inicial foi aberta. No topo (abertura normal), com o tempo
 * desde a abertura da página e o fim da sequência de texto do hero, que as
 * peças à vista no carregamento esperam. Já rolada: recarga no meio, âncora,
 * volta com restauração de scroll.
 */
export type Abertura =
  | {
      carregamento: "topo"
      msDesdeAAbertura: number
      fimDaSequenciaDoHeroEmMs: number
    }
  | { carregamento: "rolado" }

export type Carregamento = Abertura["carregamento"]

/** Uma peça de um lote, isto é, das que o observer entregou juntas. */
export type PecaDoLote = {
  /** A peça estava à vista ou acima da tela no carregamento. */
  aVistaNoCarregamento: boolean
}

/**
 * `pronta`: aparece de uma vez, sem animação. `anima`: entra com fade e
 * subida curta, depois de `esperaEmMs` e de mais `posicaoNaCascata`
 * intervalos da cascata (o intervalo fica no tema, em
 * `--intervalo-da-cascata`).
 */
export type Apresentacao =
  | { tipo: "pronta" }
  | { tipo: "anima"; esperaEmMs: number; posicaoNaCascata: number }

/** Da 5ª peça de um lote em diante, todas usam o atraso da 4ª. */
const ultimaPosicaoDaCascata = 3

/**
 * Decide, para cada peça de um lote, na ordem do lote, se ela aparece pronta
 * ou anima, e com qual atraso. Num carregamento já rolado, o que estava à
 * vista ou acima aparece pronto. Num carregamento no topo, o que estava à
 * vista abaixo do hero entra na fila depois da sequência de texto dele. O
 * resto anima em cascata.
 */
export function apresentarLote(
  lote: readonly PecaDoLote[],
  abertura: Abertura
): Apresentacao[] {
  return lote.map((peca, indice) => {
    if (abertura.carregamento === "rolado" && peca.aVistaNoCarregamento) {
      return { tipo: "pronta" }
    }
    const esperaEmMs =
      abertura.carregamento === "topo" && peca.aVistaNoCarregamento
        ? Math.max(
            0,
            abertura.fimDaSequenciaDoHeroEmMs - abertura.msDesdeAAbertura
          )
        : 0
    return {
      tipo: "anima",
      esperaEmMs,
      posicaoNaCascata: Math.min(indice, ultimaPosicaoDaCascata),
    }
  })
}
