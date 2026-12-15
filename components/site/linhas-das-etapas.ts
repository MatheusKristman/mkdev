/**
 * Como a peça de uma Etapa apareceu, até agora (ver `EntradaDasPecas`):
 * - `pronta`: apareceu sem animar, numa abertura já rolada;
 * - `entrou`: animou, e a entrada terminou em `fimDaEntradaEmMs`, na escala
 *   de `performance.now()`;
 * - `pendente`: ainda não entrou.
 */
export type EntradaDaEtapa =
  | { estado: "pronta" }
  | { estado: "entrou"; fimDaEntradaEmMs: number }
  | { estado: "pendente" }

/**
 * O que a linha de cima de uma Etapa faz:
 * - `acesa`: já aparece preenchida, sem animar;
 * - `enche`: enche a partir de `inicioEmMs`, na mesma escala da entrada;
 * - `espera`: fica cinza, esperando a vez.
 */
export type LinhaDaEtapa =
  | { tipo: "acesa" }
  | { tipo: "enche"; inicioEmMs: number }
  | { tipo: "espera" }

/** Tempos da sequência, que ficam no tema. */
export type RitmoDasLinhas = {
  duracaoDoPreenchimentoEmMs: number
  pausaEntreEtapasEmMs: number
}

/**
 * Decide, para cada Etapa, na ordem 01 → 04, o que a linha dela faz. A linha
 * de uma Etapa que entrou começa no momento mais tardio entre o fim da
 * entrada da peça dela e o fim da linha anterior mais a pausa. Depois de uma
 * Etapa pendente, todas as seguintes esperam: a sequência nunca pula uma
 * Etapa. Uma Etapa pronta tem a linha acesa, e a seguinte não espera por ela.
 */
export function decidirLinhasDasEtapas(
  etapas: readonly EntradaDaEtapa[],
  { duracaoDoPreenchimentoEmMs, pausaEntreEtapasEmMs }: RitmoDasLinhas
): LinhaDaEtapa[] {
  let fimDaAnteriorEmMs = -Infinity
  let algumaPendente = false
  return etapas.map((etapa) => {
    if (algumaPendente || etapa.estado === "pendente") {
      algumaPendente = true
      return { tipo: "espera" }
    }
    if (etapa.estado === "pronta") return { tipo: "acesa" }
    const inicioEmMs = Math.max(
      etapa.fimDaEntradaEmMs,
      fimDaAnteriorEmMs + pausaEntreEtapasEmMs
    )
    fimDaAnteriorEmMs = inicioEmMs + duracaoDoPreenchimentoEmMs
    return { tipo: "enche", inicioEmMs }
  })
}
