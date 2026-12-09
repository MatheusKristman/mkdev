import { describe, expect, it } from "vitest"

import { site } from "@/content/site"
import { montarLinkWhatsApp } from "@/content/whatsapp"

import {
  escolherSecaoAtiva,
  linkDeContato,
  linksDasSecoes,
  secaoJaNaUrl,
} from "./navegacao"

// A montagem do link já é coberta em content/whatsapp.test.ts. Aqui só
// garantimos que o contato usa essa função com o número e a mensagem do site.
describe("linkDeContato", () => {
  it("abre a conversa no WhatsApp com o número e a mensagem da configuração do site", () => {
    expect(linkDeContato.href).toBe(
      montarLinkWhatsApp(site.whatsapp.numero, site.whatsapp.mensagem)
    )
  })
})

describe("secaoJaNaUrl", () => {
  it("devolve a seção quando a URL já está no hash do link", () => {
    expect(secaoJaNaUrl("/#sobre", { pathname: "/", hash: "#sobre" })).toBe(
      "sobre"
    )
  })

  it("não devolve nada quando a URL está em outra seção ou sem hash", () => {
    expect(secaoJaNaUrl("/#sobre", { pathname: "/", hash: "#projetos" })).toBe(
      null
    )
    expect(secaoJaNaUrl("/#sobre", { pathname: "/", hash: "" })).toBe(null)
  })

  it("não devolve nada quando o hash é o mesmo, mas a página é outra", () => {
    expect(
      secaoJaNaUrl("/#sobre", { pathname: "/termos", hash: "#sobre" })
    ).toBe(null)
  })

  it("não devolve nada para um link sem hash", () => {
    expect(secaoJaNaUrl("/", { pathname: "/", hash: "" })).toBe(null)
  })
})

describe("escolherSecaoAtiva", () => {
  it("não ativa nenhuma seção quando nenhuma cruza a linha de ativação", () => {
    expect(escolherSecaoAtiva([], linksDasSecoes)).toBe(null)
  })

  it("não ativa nenhuma seção quando só o Hero ou só Contato cruzam a linha", () => {
    expect(escolherSecaoAtiva(["hero"], linksDasSecoes)).toBe(null)
    expect(escolherSecaoAtiva(["contato"], linksDasSecoes)).toBe(null)
  })

  it("ativa a seção com link no menu que cruza a linha", () => {
    expect(escolherSecaoAtiva(["projetos"], linksDasSecoes)).toBe("projetos")
  })

  it("na transição entre duas seções, ativa a primeira na ordem da página", () => {
    expect(escolherSecaoAtiva(["processo", "sobre"], linksDasSecoes)).toBe(
      "processo"
    )
    expect(escolherSecaoAtiva(["sobre", "processo"], linksDasSecoes)).toBe(
      "processo"
    )
  })

  it("ignora seções que não têm link no menu", () => {
    expect(escolherSecaoAtiva(["hero", "servicos"], linksDasSecoes)).toBe(
      "servicos"
    )
    expect(escolherSecaoAtiva(["sobre", "contato"], linksDasSecoes)).toBe(
      "sobre"
    )
  })
})
