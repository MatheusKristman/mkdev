import { describe, expect, it } from "vitest"

import { type Abertura, apresentarLote } from "./apresentacao-do-lote"

const entrandoPelaRolagem = { aVistaNoCarregamento: false }
const aVistaNoCarregamento = { aVistaNoCarregamento: true }

/** No topo, com a sequência do hero terminando em 970ms. */
function abertaNoTopoHa(msDesdeAAbertura: number): Abertura {
  return {
    carregamento: "topo",
    msDesdeAAbertura,
    fimDaSequenciaDoHeroEmMs: 970,
  }
}

const abertaNoTopoHaMuito = abertaNoTopoHa(10_000)
const abertaRolada: Abertura = { carregamento: "rolado" }

describe("apresentarLote", () => {
  it("num lote de uma peça só, ela anima sem atraso", () => {
    expect(apresentarLote([entrandoPelaRolagem], abertaNoTopoHaMuito)).toEqual([
      { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 0 },
    ])
  })

  it("peças que entram juntas fazem cascata na ordem do lote", () => {
    expect(
      apresentarLote(
        [entrandoPelaRolagem, entrandoPelaRolagem, entrandoPelaRolagem],
        abertaNoTopoHaMuito
      )
    ).toEqual([
      { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 0 },
      { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 1 },
      { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 2 },
    ])
  })

  it("a cascata vai até a 4ª posição; da 5ª peça em diante, todas usam o atraso máximo", () => {
    const lote = Array.from({ length: 7 }, () => entrandoPelaRolagem)

    expect(
      apresentarLote(lote, abertaNoTopoHaMuito).map((apresentacao) =>
        apresentacao.tipo === "anima" ? apresentacao.posicaoNaCascata : null
      )
    ).toEqual([0, 1, 2, 3, 3, 3, 3])
  })

  describe("carregamento já rolado", () => {
    it("as peças à vista ou acima da tela no carregamento aparecem prontas", () => {
      expect(
        apresentarLote(
          [aVistaNoCarregamento, aVistaNoCarregamento, aVistaNoCarregamento],
          abertaRolada
        )
      ).toEqual([{ tipo: "pronta" }, { tipo: "pronta" }, { tipo: "pronta" }])
    })

    it("as peças que entram depois pela rolagem animam normalmente, em cascata", () => {
      expect(
        apresentarLote([entrandoPelaRolagem, entrandoPelaRolagem], abertaRolada)
      ).toEqual([
        { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 0 },
        { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 1 },
      ])
    })
  })

  describe("carregamento no topo", () => {
    it("as peças à vista abaixo do hero esperam até o fim da sequência do hero, contado da abertura", () => {
      expect(
        apresentarLote([aVistaNoCarregamento], abertaNoTopoHa(300))
      ).toEqual([{ tipo: "anima", esperaEmMs: 670, posicaoNaCascata: 0 }])
    })

    it("com o JS chegando depois do fim da sequência do hero, as peças animam sem atraso extra", () => {
      expect(
        apresentarLote(
          [aVistaNoCarregamento, aVistaNoCarregamento],
          abertaNoTopoHa(1500)
        )
      ).toEqual([
        { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 0 },
        { tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 1 },
      ])
    })

    it("a cascata entre as peças se mantém sobre a espera inicial", () => {
      expect(
        apresentarLote(
          [aVistaNoCarregamento, aVistaNoCarregamento, aVistaNoCarregamento],
          abertaNoTopoHa(100)
        )
      ).toEqual([
        { tipo: "anima", esperaEmMs: 870, posicaoNaCascata: 0 },
        { tipo: "anima", esperaEmMs: 870, posicaoNaCascata: 1 },
        { tipo: "anima", esperaEmMs: 870, posicaoNaCascata: 2 },
      ])
    })

    it("as peças que entram depois pela rolagem não esperam o hero", () => {
      expect(
        apresentarLote([entrandoPelaRolagem], abertaNoTopoHa(300))
      ).toEqual([{ tipo: "anima", esperaEmMs: 0, posicaoNaCascata: 0 }])
    })
  })
})
