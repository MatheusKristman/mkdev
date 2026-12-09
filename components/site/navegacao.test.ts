import { describe, expect, it } from "vitest"

import { site } from "@/content/site"
import { montarLinkWhatsApp } from "@/content/whatsapp"

import { linkDeContato } from "./navegacao"

// A montagem do link já é coberta em content/whatsapp.test.ts. Aqui só
// garantimos que o contato usa essa função com o número e a mensagem do site.
describe("linkDeContato", () => {
  it("abre a conversa no WhatsApp com o número e a mensagem da configuração do site", () => {
    expect(linkDeContato.href).toBe(
      montarLinkWhatsApp(site.whatsapp.numero, site.whatsapp.mensagem)
    )
  })
})
