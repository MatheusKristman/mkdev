import { describe, expect, it } from "vitest"

import { rotacaoDosPrints } from "./rotacao-dos-prints"

describe("rotacaoDosPrints", () => {
  it("no passo 0, o 1º Print do hero fica no centro, o 2º à direita e o 3º à esquerda", () => {
    expect(rotacaoDosPrints(0).posicoes).toEqual(["centro", "direita", "esquerda"])
  })

  // A cada avanço, o da direita vai ao centro, o do centro à esquerda e o da
  // esquerda à direita.
  it.each([
    { passo: 1, posicoes: ["esquerda", "centro", "direita"] },
    { passo: 2, posicoes: ["direita", "esquerda", "centro"] },
  ])("no passo $passo, a rotação girou para a esquerda", ({ passo, posicoes }) => {
    expect(rotacaoDosPrints(passo).posicoes).toEqual(posicoes)
  })

  it.each([3, 6, 300, 3_000_000_000])(
    "no passo %i, o ciclo voltou à ordem inicial",
    (passo) => {
      expect(rotacaoDosPrints(passo).posicoes).toEqual(["centro", "direita", "esquerda"])
    }
  )

  it("no passo 0, nenhum Print do hero está voltando com fade", () => {
    expect(rotacaoDosPrints(0).voltandoComFade).toBeNull()
  })

  // O que estava à esquerda no passo anterior é o que volta, com fade, à direita.
  it.each([
    { passo: 1, voltandoComFade: 2 },
    { passo: 2, voltandoComFade: 0 },
    { passo: 3, voltandoComFade: 1 },
    { passo: 3_000_000_001, voltandoComFade: 2 },
  ])(
    "no passo $passo, volta com fade o Print do hero de índice $voltandoComFade, que saiu da esquerda",
    ({ passo, voltandoComFade }) => {
      expect(rotacaoDosPrints(passo - 1).posicoes[voltandoComFade]).toBe("esquerda")
      expect(rotacaoDosPrints(passo).voltandoComFade).toBe(voltandoComFade)
    }
  )

  it("num passo grande fora do múltiplo de 3, segue a mesma rotação", () => {
    expect(rotacaoDosPrints(3_000_000_001).posicoes).toEqual([
      "esquerda",
      "centro",
      "direita",
    ])
  })

  it.each([0, 1, 2, 3, 4, 5, 1_000_000_007])(
    "no passo %i, centro, esquerda e direita estão ocupadas, uma por Print do hero",
    (passo) => {
      expect([...rotacaoDosPrints(passo).posicoes].sort()).toEqual([
        "centro",
        "direita",
        "esquerda",
      ])
    }
  )
})
