import { describe, expect, it } from "vitest"

import { apresentarLote } from "./apresentacao-do-lote"

const entrandoPelaRolagem = { aVistaNoCarregamento: false }

describe("apresentarLote", () => {
  it("num lote de uma peça só, ela anima sem atraso", () => {
    expect(apresentarLote([entrandoPelaRolagem], "topo")).toEqual([
      { tipo: "anima", posicaoNaCascata: 0 },
    ])
  })

  it("peças que entram juntas fazem cascata na ordem do lote", () => {
    expect(
      apresentarLote(
        [entrandoPelaRolagem, entrandoPelaRolagem, entrandoPelaRolagem],
        "topo"
      )
    ).toEqual([
      { tipo: "anima", posicaoNaCascata: 0 },
      { tipo: "anima", posicaoNaCascata: 1 },
      { tipo: "anima", posicaoNaCascata: 2 },
    ])
  })

  it("a cascata vai até a 4ª posição; da 5ª peça em diante, todas usam o atraso máximo", () => {
    const lote = Array.from({ length: 7 }, () => entrandoPelaRolagem)

    expect(
      apresentarLote(lote, "topo").map((apresentacao) =>
        apresentacao.tipo === "anima" ? apresentacao.posicaoNaCascata : null
      )
    ).toEqual([0, 1, 2, 3, 3, 3, 3])
  })

  describe("carregamento já rolado", () => {
    it("as peças à vista ou acima da tela no carregamento aparecem prontas", () => {
      const aVista = { aVistaNoCarregamento: true }

      expect(apresentarLote([aVista, aVista, aVista], "rolado")).toEqual([
        { tipo: "pronta" },
        { tipo: "pronta" },
        { tipo: "pronta" },
      ])
    })

    it("as peças que entram depois pela rolagem animam normalmente, em cascata", () => {
      expect(
        apresentarLote([entrandoPelaRolagem, entrandoPelaRolagem], "rolado")
      ).toEqual([
        { tipo: "anima", posicaoNaCascata: 0 },
        { tipo: "anima", posicaoNaCascata: 1 },
      ])
    })
  })

  it("no carregamento no topo, as peças à vista no carregamento animam", () => {
    const aVista = { aVistaNoCarregamento: true }

    expect(apresentarLote([aVista, aVista], "topo")).toEqual([
      { tipo: "anima", posicaoNaCascata: 0 },
      { tipo: "anima", posicaoNaCascata: 1 },
    ])
  })
})
