import { describe, expect, it } from "vitest"

import { organizarProjetos } from "./organizar-projetos"

type ProjetoDeTeste = { nome: string; destaque?: boolean }

function projeto(nome: string, destaque?: boolean): ProjetoDeTeste {
  return destaque ? { nome, destaque } : { nome }
}

describe("organizarProjetos", () => {
  it.each([
    { quantidade: 0, projetos: [] },
    { quantidade: 1, projetos: [projeto("A")] },
    { quantidade: 2, projetos: [projeto("A"), projeto("B", true)] },
  ])(
    "com $quantidade Projeto(s), usa 2 colunas mantendo a ordem",
    ({ projetos }) => {
      expect(organizarProjetos(projetos)).toEqual({
        layout: "duas-colunas",
        projetos,
      })
    }
  )

  it("com 3 Projetos sem marcação, o primeiro é o destaque e os demais seguem na ordem", () => {
    const a = projeto("A")
    const b = projeto("B")
    const c = projeto("C")

    expect(organizarProjetos([a, b, c])).toEqual({
      layout: "com-destaque",
      destaque: a,
      demais: [b, c],
    })
  })

  it("um Projeto marcado no meio da lista é o destaque e sai dos demais", () => {
    const a = projeto("A")
    const b = projeto("B", true)
    const c = projeto("C")

    expect(organizarProjetos([a, b, c])).toEqual({
      layout: "com-destaque",
      destaque: b,
      demais: [a, c],
    })
  })

  it("com mais de um Projeto marcado, vale o primeiro marcado", () => {
    const a = projeto("A")
    const b = projeto("B", true)
    const c = projeto("C")
    const d = projeto("D", true)

    expect(organizarProjetos([a, b, c, d])).toEqual({
      layout: "com-destaque",
      destaque: b,
      demais: [a, c, d],
    })
  })
})
