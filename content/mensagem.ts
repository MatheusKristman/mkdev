import { servicos, type ServicoId } from "./servicos"
import { montarLinkWhatsApp } from "./whatsapp"

/** Valor do campo de Serviço quando o visitante ainda não sabe do que precisa. */
export const aindaNaoSei = "ainda-nao-sei"

/**
 * As opções do campo de Serviço: os Serviços do conteúdo, na ordem dele, e
 * "Ainda não sei" por último.
 */
export const opcoesDeServico: readonly {
  valor: Mensagem["servico"]
  nome: string
}[] = [
  ...servicos.map((servico) => ({ valor: servico.id, nome: servico.nome })),
  { valor: aindaNaoSei, nome: "Ainda não sei" },
]

/** O que o visitante envia pelo formulário de contato, já normalizado. */
export type Mensagem = {
  nome: string
  email: string
  /** Só dígitos; vazio quando o visitante não informou. */
  whatsapp: string
  servico: ServicoId | typeof aindaNaoSei
  sobre: string
}

/** Os campos como vêm do formulário: strings cruas, ausentes se não enviados. */
export type CamposDoFormulario = {
  nome?: string
  email?: string
  whatsapp?: string
  servico?: string
  sobre?: string
  consentimento?: string
  /**
   * O honeypot: um campo escondido do visitante que só robôs preenchem. O nome
   * é plausível para que o robô o preencha como qualquer outro.
   */
  site?: string
}

export type CampoDoFormulario = keyof CamposDoFormulario

/** Texto do erro de cada campo inválido, para mostrar embaixo dele. */
export type ErrosDaMensagem = Partial<Record<CampoDoFormulario, string>>

export type ResultadoDaValidacao =
  | { tipo: "valida"; mensagem: Mensagem }
  | { tipo: "invalida"; erros: ErrosDaMensagem }
  /** O honeypot veio preenchido: quem enviou é um robô. Não é um erro. */
  | { tipo: "robo" }

/**
 * Tamanhos aceitos, em caracteres, depois de aparar os espaços. No
 * formulário, os máximos também viram `maxLength`, que só limita a digitação
 * (menos no WhatsApp, em que a formatação digitada também conta).
 */
export const limites = {
  nome: { maximo: 100 },
  email: { maximo: 254 },
  sobre: { minimo: 20, maximo: 5000 },
  /** Em dígitos, depois de tirar a formatação. */
  whatsapp: { minimo: 10, maximo: 13 },
} as const

/**
 * Confere os campos do formulário e devolve a Mensagem normalizada: espaços
 * aparados e WhatsApp só com dígitos. Com o honeypot preenchido, devolve o
 * caso de robô, qualquer que seja o resto.
 */
export function validarMensagem(
  campos: CamposDoFormulario
): ResultadoDaValidacao {
  if (aparar(campos.site)) return { tipo: "robo" }

  const nome = aparar(campos.nome)
  const email = aparar(campos.email)
  const opcao = opcaoDeServico(aparar(campos.servico))
  const sobre = aparar(campos.sobre)
  const whatsapp = aparar(campos.whatsapp).replace(/\D/g, "")

  const erros: ErrosDaMensagem = {}
  if (!nome) erros.nome = "Informe seu nome."
  else if (nome.length > limites.nome.maximo) {
    erros.nome = `Use até ${limites.nome.maximo} caracteres.`
  }
  if (!email) erros.email = "Informe seu e-mail."
  else if (email.length > limites.email.maximo) {
    erros.email = `Use até ${limites.email.maximo} caracteres.`
  } else if (!formatoDeEmail.test(email)) {
    erros.email = "Informe um e-mail válido, como voce@empresa.com.br."
  }
  if (
    whatsapp &&
    (whatsapp.length < limites.whatsapp.minimo ||
      whatsapp.length > limites.whatsapp.maximo)
  ) {
    erros.whatsapp = "Informe o WhatsApp com DDD, ou deixe em branco."
  }
  if (!opcao) erros.servico = "Escolha o serviço que você procura."
  if (!sobre) erros.sobre = "Conte um pouco sobre o projeto."
  else if (sobre.length < limites.sobre.minimo) {
    erros.sobre = `Conte um pouco mais: use pelo menos ${limites.sobre.minimo} caracteres.`
  } else if (sobre.length > limites.sobre.maximo) {
    erros.sobre = `Use até ${limites.sobre.maximo} caracteres.`
  }
  if (!campos.consentimento) {
    erros.consentimento = "É preciso concordar para enviar."
  }

  // `!opcao` já está em `erros`; repetido aqui só para o TypeScript.
  if (!opcao || Object.keys(erros).length > 0) {
    return { tipo: "invalida", erros }
  }

  return {
    tipo: "valida",
    mensagem: {
      nome,
      email,
      whatsapp,
      servico: opcao.valor,
      sobre,
    },
  }
}

/** Formato básico: algo@algo.algo, sem espaços. */
const formatoDeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function opcaoDeServico(valor: string) {
  return opcoesDeServico.find((opcao) => opcao.valor === valor)
}

function aparar(valor: string | undefined): string {
  return (valor ?? "").trim()
}

/** O que o e-mail precisa da configuração do site. */
export type ConfiguracaoDoEmail = {
  /** Endereço do site, com ou sem protocolo, `www` e barra final. */
  dominio: string
  /** Caixa que recebe as Mensagens. */
  email: string
}

export type EmailDaMensagem = {
  from: string
  to: string
  replyTo: string
  subject: string
  text: string
}

/** Monta o e-mail que leva a Mensagem até o Matheus, pronto para o Resend. */
export function montarEmailDaMensagem(
  mensagem: Mensagem,
  configuracao: ConfiguracaoDoEmail
): EmailDaMensagem {
  const servico = opcaoDeServico(mensagem.servico)?.nome

  return {
    from: `Site MKDev <site@${hostDoDominio(configuracao.dominio)}>`,
    to: configuracao.email,
    replyTo: mensagem.email,
    subject: `Nova mensagem do site — ${servico} — ${mensagem.nome}`,
    text: [
      `Nome: ${mensagem.nome}`,
      `E-mail: ${mensagem.email}`,
      ...(mensagem.whatsapp
        ? [`WhatsApp: ${montarLinkWhatsApp(comDDI(mensagem.whatsapp))}`]
        : []),
      `Serviço: ${servico}`,
      "",
      "Sobre o projeto:",
      mensagem.sobre,
    ].join("\n"),
  }
}

/** "https://www.mkdev.com.br/" → "mkdev.com.br". */
function hostDoDominio(dominio: string): string {
  return dominio
    .replace(/^[a-z]+:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "")
}

/**
 * O `wa.me` exige o DDI. Com 10 ou 11 dígitos (DDD e número), o visitante
 * digitou um número brasileiro sem DDI, então ele ganha o 55.
 */
function comDDI(digitos: string): string {
  return digitos.length <= 11 ? `55${digitos}` : digitos
}

