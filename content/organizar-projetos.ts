/**
 * Como a seção Projetos exibe a lista: em 2 colunas, com todos na ordem, ou
 * com um Projeto em destaque e os demais em grade embaixo.
 */
export type ProjetosParaExibicao<P> =
  | { layout: "duas-colunas"; projetos: P[] }
  | { layout: "com-destaque"; destaque: P; demais: P[] }

/**
 * Organiza os Projetos para exibição. Com menos de 3, o layout é de 2 colunas.
 * Com 3 ou mais, o Projeto em destaque é o primeiro marcado com `destaque`
 * (ou, se nenhum for marcado, o primeiro da lista), e os demais seguem na
 * ordem, sem ele.
 */
export function organizarProjetos<P extends { destaque?: boolean }>(
  projetos: readonly P[]
): ProjetosParaExibicao<P> {
  if (projetos.length < 3) {
    return { layout: "duas-colunas", projetos: [...projetos] }
  }

  const indice = Math.max(
    projetos.findIndex((projeto) => projeto.destaque),
    0
  )

  return {
    layout: "com-destaque",
    destaque: projetos[indice],
    demais: projetos.filter((_, i) => i !== indice),
  }
}
