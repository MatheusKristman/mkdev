/**
 * Atributos que ligam a seção do Processo (`Processo`, no servidor) à
 * sequência das linhas das Etapas (`SequenciaDasEtapas`, no cliente) e ao
 * CSS dela, em `globals.css`.
 */

/** Marca o `<li>` de uma Etapa. */
export const atributoDaEtapa = "data-etapa"
export const marcaDaEtapa = { [atributoDaEtapa]: "" } as const

/** O preenchimento azul da linha de cima de uma Etapa. */
export const preenchimentoDaEtapa = { "data-preenchimento-da-etapa": "" } as const

/** O número de uma Etapa, que acende junto com a linha. */
export const numeroDaEtapa = { "data-numero-da-etapa": "" } as const

/**
 * O que a linha da Etapa faz, aplicado no `<li>` pelo componente client:
 * `acesa` ou `enche` (com a espera em `--espera-do-preenchimento`). Sem ele,
 * com a entrada das peças ativa, a linha fica cinza, esperando a vez.
 */
export const atributoDaLinha = "data-linha-estado"
