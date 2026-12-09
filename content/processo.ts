/** As 4 etapas do processo de trabalho, na ordem em que acontecem. */
export const etapas = [
  {
    titulo: "Conversa e diagnóstico",
    descricao:
      "Entendo o seu negócio, o público e o que o projeto precisa resolver.",
  },
  {
    titulo: "Proposta e escopo",
    descricao:
      "Você recebe escopo, prazo e investimento por escrito, antes de qualquer linha de código.",
  },
  {
    titulo: "Design e desenvolvimento",
    descricao:
      "Construo em etapas, com prévias para você acompanhar e ajustar no caminho.",
  },
  {
    titulo: "Entrega e suporte",
    descricao:
      "Publicação, orientação de uso e acompanhamento após o lançamento.",
  },
] as const satisfies readonly {
  titulo: string
  descricao: string
}[]
