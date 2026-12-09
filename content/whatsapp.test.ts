import { describe, expect, it } from "vitest"

import { montarLinkWhatsApp } from "./whatsapp"

describe("montarLinkWhatsApp", () => {
  it("deixa o número só com dígitos", () => {
    const link = montarLinkWhatsApp("+55 (11) 91234-5678", "Oi")

    expect(link).toBe("https://wa.me/5511912345678?text=Oi")
  })

  it("codifica acentos, pontuação, espaços e o ponto de exclamação da mensagem", () => {
    const link = montarLinkWhatsApp(
      "5511912345678",
      "Olá, Matheus! Quero um orçamento, não um contrato."
    )

    expect(link).toBe(
      "https://wa.me/5511912345678?text=Ol%C3%A1%2C%20Matheus%21%20Quero%20um%20or%C3%A7amento%2C%20n%C3%A3o%20um%20contrato."
    )
  })

  it("sem mensagem, abre só a conversa, sem texto pronto", () => {
    expect(montarLinkWhatsApp("+55 (11) 91234-5678")).toBe(
      "https://wa.me/5511912345678"
    )
  })
})
