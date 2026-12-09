"use server"

import { Resend } from "resend"

import {
  montarEmailDaMensagem,
  validarMensagem,
  type CamposDoFormulario,
  type ErrosDaMensagem,
} from "@/content/mensagem"
import { site } from "@/content/site"

export type EstadoDoEnvio =
  | { tipo: "inicial" }
  | { tipo: "erros-de-validacao"; erros: ErrosDaMensagem }
  | { tipo: "enviado" }
  | { tipo: "falha-no-envio" }

const campos = [
  "nome",
  "email",
  "whatsapp",
  "servico",
  "sobre",
  "consentimento",
  "site",
] as const satisfies readonly (keyof CamposDoFormulario)[]

/**
 * Server Action do formulário de contato (via `useActionState`): valida a
 * Mensagem, monta o e-mail e o envia pelo Resend. Os detalhes de uma falha
 * vão só para o log do servidor, nunca para o visitante.
 *
 * Se o honeypot veio preenchido, responde "enviado" sem chamar o Resend: o
 * robô vê o mesmo resultado de um envio real e não percebe o bloqueio.
 */
export async function enviarMensagem(
  _estadoAnterior: EstadoDoEnvio,
  formData: FormData
): Promise<EstadoDoEnvio> {
  const resultado = validarMensagem(lerCampos(formData))
  if (resultado.tipo === "robo") return { tipo: "enviado" }
  if (resultado.tipo === "invalida") {
    return { tipo: "erros-de-validacao", erros: resultado.erros }
  }

  const chave = process.env.RESEND_API_KEY
  if (!chave) {
    console.error("Mensagem não enviada: RESEND_API_KEY não está definida.")
    return { tipo: "falha-no-envio" }
  }

  try {
    const { error } = await new Resend(chave).emails.send(
      montarEmailDaMensagem(resultado.mensagem, site)
    )
    if (error) {
      console.error("Mensagem não enviada: o Resend recusou o envio.", error)
      return { tipo: "falha-no-envio" }
    }
  } catch (erro) {
    console.error("Mensagem não enviada: erro ao chamar o Resend.", erro)
    return { tipo: "falha-no-envio" }
  }

  return { tipo: "enviado" }
}

/** Só os campos conhecidos e só valores de texto (nunca arquivos). */
function lerCampos(formData: FormData): CamposDoFormulario {
  return Object.fromEntries(
    campos.flatMap((campo) => {
      const valor = formData.get(campo)
      return typeof valor === "string" ? [[campo, valor]] : []
    })
  )
}
