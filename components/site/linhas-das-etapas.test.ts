import { describe, expect, it } from "vitest"

import { decidirLinhasDasEtapas, type EntradaDaEtapa } from "./linhas-das-etapas"

const ritmo = { duracaoDoPreenchimentoEmMs: 700, pausaEntreEtapasEmMs: 250 }

const pendente: EntradaDaEtapa = { estado: "pendente" }
const pronta: EntradaDaEtapa = { estado: "pronta" }

function entrouEm(fimDaEntradaEmMs: number): EntradaDaEtapa {
  return { estado: "entrou", fimDaEntradaEmMs }
}

describe("decidirLinhasDasEtapas", () => {
  it("nenhuma Etapa entrou: todas as linhas esperam", () => {
    expect(
      decidirLinhasDasEtapas([pendente, pendente, pendente, pendente], ritmo)
    ).toEqual([
      { tipo: "espera" },
      { tipo: "espera" },
      { tipo: "espera" },
      { tipo: "espera" },
    ])
  })

  it("as quatro Etapas entram juntas: as linhas enchem em sequência, cada uma 700ms + 250ms depois da anterior, e a primeira começa no fim da entrada da peça dela", () => {
    expect(
      decidirLinhasDasEtapas(
        [entrouEm(1000), entrouEm(1090), entrouEm(1180), entrouEm(1270)],
        ritmo
      )
    ).toEqual([
      { tipo: "enche", inicioEmMs: 1000 },
      { tipo: "enche", inicioEmMs: 1950 },
      { tipo: "enche", inicioEmMs: 2900 },
      { tipo: "enche", inicioEmMs: 3850 },
    ])
  })

  it("uma Etapa que entra depois de a linha anterior já ter terminado começa no fim da entrada da peça dela, sem esperar mais", () => {
    expect(
      decidirLinhasDasEtapas([entrouEm(1000), entrouEm(5000)], ritmo)
    ).toEqual([
      { tipo: "enche", inicioEmMs: 1000 },
      { tipo: "enche", inicioEmMs: 5000 },
    ])
  })

  it("uma Etapa que entra antes de a linha anterior terminar espera o fim dela mais a pausa", () => {
    expect(
      decidirLinhasDasEtapas([entrouEm(1000), entrouEm(1500)], ritmo)
    ).toEqual([
      { tipo: "enche", inicioEmMs: 1000 },
      { tipo: "enche", inicioEmMs: 1950 },
    ])
  })

  it("com a Etapa anterior ainda pendente, a linha espera, mesmo com a peça dela já tendo entrado", () => {
    expect(
      decidirLinhasDasEtapas(
        [entrouEm(1000), pendente, entrouEm(1500), entrouEm(1600)],
        ritmo
      )
    ).toEqual([
      { tipo: "enche", inicioEmMs: 1000 },
      { tipo: "espera" },
      { tipo: "espera" },
      { tipo: "espera" },
    ])
  })

  it("todas as Etapas prontas: todas as linhas acesas, sem animar", () => {
    expect(
      decidirLinhasDasEtapas([pronta, pronta, pronta, pronta], ritmo)
    ).toEqual([
      { tipo: "acesa" },
      { tipo: "acesa" },
      { tipo: "acesa" },
      { tipo: "acesa" },
    ])
  })

  it("com algumas Etapas prontas e as seguintes entrando, as prontas ficam acesas e a primeira que entra começa no fim da entrada da peça dela, sem pausa extra", () => {
    expect(
      decidirLinhasDasEtapas(
        [pronta, pronta, entrouEm(3000), entrouEm(3090)],
        ritmo
      )
    ).toEqual([
      { tipo: "acesa" },
      { tipo: "acesa" },
      { tipo: "enche", inicioEmMs: 3000 },
      { tipo: "enche", inicioEmMs: 3950 },
    ])
  })
})
