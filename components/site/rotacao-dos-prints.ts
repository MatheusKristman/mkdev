export type PosicaoDoPrint = "centro" | "esquerda" | "direita"

/** Índice de um Print do hero na tupla da configuração. */
export type IndiceDoPrint = 0 | 1 | 2

/** Posições no passo 0, na ordem dos Prints do hero da configuração. */
const ordemInicial = ["centro", "direita", "esquerda"] as const

export type RotacaoDosPrints = {
  /** A posição de cada Print do hero, na ordem da configuração. */
  posicoes: readonly [PosicaoDoPrint, PosicaoDoPrint, PosicaoDoPrint]
  /**
   * O Print do hero que acabou de passar da esquerda para a direita e por isso
   * troca de lado com fade em vez de deslizar. `null` no passo 0, que ainda
   * não teve avanço.
   */
  voltandoComFade: IndiceDoPrint | null
}

/**
 * Onde cada Print do hero fica no passo `passo` (inteiro ≥ 0) do carrossel. A
 * cada avanço a rotação gira para a esquerda: o da direita vai ao centro, o do
 * centro à esquerda e o da esquerda volta à direita. O ciclo se repete a cada
 * 3 passos.
 */
export function rotacaoDosPrints(passo: number): RotacaoDosPrints {
  const posicaoDe = (indice: IndiceDoPrint) =>
    ordemInicial[(((indice - passo) % 3) + 3) % 3]

  const posicoes = [posicaoDe(0), posicaoDe(1), posicaoDe(2)] as const

  return {
    posicoes,
    voltandoComFade:
      passo === 0 ? null : (posicoes.indexOf("direita") as IndiceDoPrint),
  }
}
