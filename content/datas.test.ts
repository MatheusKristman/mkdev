import { describe, expect, it } from "vitest"

import { formatarData } from "./datas"

describe("formatarData", () => {
  it("escreve a data por extenso, sem zero à esquerda no dia", () => {
    expect(formatarData("2026-12-08")).toBe("8 de dezembro de 2026")
  })

  it("recusa data fora do formato AAAA-MM-DD ou com mês inexistente", () => {
    expect(() => formatarData("08/12/2026")).toThrow()
    expect(() => formatarData("2026-13-08")).toThrow()
  })
})
