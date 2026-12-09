import { describe, expect, it } from "vitest"

import {
  montarEmailDaMensagem,
  validarMensagem,
  type Mensagem,
} from "./mensagem"

const configuracao = {
  dominio: "https://mkdev.com.br",
  email: "contato@mkdev.com.br",
}

const mensagem: Mensagem = {
  nome: "Ana Souza",
  email: "ana@empresa.com.br",
  whatsapp: "",
  servico: "landing-page",
  sobre: "Preciso de uma landing page para o lançamento do meu curso.",
}

describe("montarEmailDaMensagem", () => {
  it.each([
    "https://mkdev.com.br",
    "https://www.mkdev.com.br",
    "https://www.mkdev.com.br/",
    "http://mkdev.com.br/",
    "mkdev.com.br",
  ])("o From usa o domínio de %s sem protocolo, www ou barra final", (dominio) => {
    const email = montarEmailDaMensagem(mensagem, { ...configuracao, dominio })

    expect(email.from).toBe("Site MKDev <site@mkdev.com.br>")
  })

  it("vai para o e-mail do site, com Reply-To no e-mail do visitante", () => {
    const email = montarEmailDaMensagem(mensagem, configuracao)

    expect(email.to).toBe("contato@mkdev.com.br")
    expect(email.replyTo).toBe("ana@empresa.com.br")
  })

  it("o assunto traz o nome do Serviço, não o id, e o nome do visitante", () => {
    const email = montarEmailDaMensagem(mensagem, configuracao)

    expect(email.subject).toBe(
      "Nova mensagem do site — Landing page — Ana Souza"
    )
  })

  it('o assunto traz "Ainda não sei" quando o visitante não escolheu um Serviço', () => {
    const email = montarEmailDaMensagem(
      { ...mensagem, servico: "ainda-nao-sei" },
      configuracao
    )

    expect(email.subject).toBe(
      "Nova mensagem do site — Ainda não sei — Ana Souza"
    )
  })

  it("sem WhatsApp, o corpo rotula os campos, omite a linha do WhatsApp e termina no texto do projeto", () => {
    const email = montarEmailDaMensagem(
      { ...mensagem, sobre: "Primeira linha.\nSegunda linha." },
      configuracao
    )

    expect(email.text).toBe(
      [
        "Nome: Ana Souza",
        "E-mail: ana@empresa.com.br",
        "Serviço: Landing page",
        "",
        "Sobre o projeto:",
        "Primeira linha.",
        "Segunda linha.",
      ].join("\n")
    )
  })

  it.each([
    { whatsapp: "11912345678", caso: "sem DDI, ganha o 55 do Brasil" },
    { whatsapp: "5511912345678", caso: "com DDI, fica como veio" },
  ])("com WhatsApp $caso, o corpo traz o link wa.me", ({ whatsapp }) => {
    const email = montarEmailDaMensagem({ ...mensagem, whatsapp }, configuracao)

    expect(email.text).toBe(
      [
        "Nome: Ana Souza",
        "E-mail: ana@empresa.com.br",
        "WhatsApp: https://wa.me/5511912345678",
        "Serviço: Landing page",
        "",
        "Sobre o projeto:",
        "Preciso de uma landing page para o lançamento do meu curso.",
      ].join("\n")
    )
  })
})

const camposValidos = {
  nome: "  Ana Souza ",
  email: " ana@empresa.com.br ",
  whatsapp: "(11) 91234-5678",
  servico: "landing-page",
  sobre: "  Preciso de uma landing page para o lançamento do meu curso.  ",
  consentimento: "on",
}

describe("validarMensagem", () => {
  it("entrada completa vira a Mensagem com espaços aparados e WhatsApp só com dígitos", () => {
    expect(validarMensagem(camposValidos)).toEqual({
      tipo: "valida",
      mensagem: {
        nome: "Ana Souza",
        email: "ana@empresa.com.br",
        whatsapp: "11912345678",
        servico: "landing-page",
        sobre: "Preciso de uma landing page para o lançamento do meu curso.",
      },
    })
  })

  it("obrigatórios vazios, só com espaços ou ausentes dão erro em cada um, todos de uma vez", () => {
    const resultado = validarMensagem({
      nome: "   ",
      email: "",
      whatsapp: "",
      servico: "",
    })

    expect(resultado.tipo).toBe("invalida")
    expect(Object.keys(resultado.tipo === "invalida" ? resultado.erros : {}).sort()).toEqual(
      ["consentimento", "email", "nome", "servico", "sobre"]
    )
  })

  it("WhatsApp vazio é aceito, porque é opcional", () => {
    const resultado = validarMensagem({ ...camposValidos, whatsapp: "" })

    expect(resultado).toMatchObject({ tipo: "valida", mensagem: { whatsapp: "" } })
  })

  it("um Serviço fora da lista do conteúdo dá erro", () => {
    const resultado = validarMensagem({ ...camposValidos, servico: "app-mobile" })

    expect(resultado).toMatchObject({
      tipo: "invalida",
      erros: { servico: expect.any(String) },
    })
  })

  it('"Ainda não sei" é aceito como Serviço', () => {
    const resultado = validarMensagem({ ...camposValidos, servico: "ainda-nao-sei" })

    expect(resultado).toMatchObject({
      tipo: "valida",
      mensagem: { servico: "ainda-nao-sei" },
    })
  })
})
