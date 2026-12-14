/**
 * Como a página inicial foi aberta: no topo (abertura normal) ou já rolada
 * (recarga no meio, âncora, volta com restauração de scroll).
 */
export type Carregamento = "topo" | "rolado"

/** Uma peça de um lote, isto é, das que o observer entregou juntas. */
export type PecaDoLote = {
  /** A peça estava à vista ou acima da tela no carregamento. */
  aVistaNoCarregamento: boolean
}

/**
 * `pronta`: aparece de uma vez, sem animação. `anima`: entra com fade e
 * subida curta, esperando `posicaoNaCascata` intervalos da cascata (o
 * intervalo fica no tema, em `--intervalo-da-cascata`).
 */
export type Apresentacao =
  | { tipo: "pronta" }
  | { tipo: "anima"; posicaoNaCascata: number }

/** Da 5ª peça de um lote em diante, todas usam o atraso da 4ª. */
const ultimaPosicaoDaCascata = 3

/**
 * Decide, para cada peça de um lote, na ordem do lote, se ela aparece pronta
 * ou anima, e em que posição da cascata. Num carregamento já rolado, o que
 * estava à vista ou acima aparece pronto; o resto anima em cascata.
 */
export function apresentarLote(
  lote: readonly PecaDoLote[],
  carregamento: Carregamento
): Apresentacao[] {
  return lote.map((peca, indice) =>
    carregamento === "rolado" && peca.aVistaNoCarregamento
      ? { tipo: "pronta" }
      : {
          tipo: "anima",
          posicaoNaCascata: Math.min(indice, ultimaPosicaoDaCascata),
        }
  )
}
