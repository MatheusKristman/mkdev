import { describe, expect, it } from "vitest"

import { site } from "@/content/site"

import { linkDeContato } from "./navegacao"

describe("linkDeContato", () => {
  it("abre a conversa no WhatsApp com o número e a mensagem da configuração do site", () => {
    const url = new URL(linkDeContato.href)

    expect(url.origin).toBe("https://wa.me")
    expect(url.pathname).toBe(`/${site.whatsapp.numero.replace(/\D/g, "")}`)
    expect(url.searchParams.get("text")).toBe(site.whatsapp.mensagem)
  })
})
