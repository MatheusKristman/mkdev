"use client"

import { ArrowRight, Loader2, XIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { useActionState, useState } from "react"
import { toast } from "sonner"

import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { opcoesDeServico } from "@/content/mensagem"
import { cn } from "@/lib/utils"

import { ignorarBarraDeRolagem } from "./dialog-do-projeto"
import { enviarMensagem, type EstadoDoEnvio } from "./enviar-mensagem"
import { estiloDoCtaPrincipal } from "./estilo-do-cta"

const estadoInicial: EstadoDoEnvio = { tipo: "inicial" }

/**
 * Modal com o formulário de contato, aberto pelo elemento em `children` (o
 * botão "Enviar um e-mail"). Ao fechar, o foco volta a esse botão.
 *
 * O envio fica fora do conteúdo do modal: fechar o modal no meio do envio não
 * o cancela, e o toast do resultado aparece mesmo assim. No sucesso, o modal
 * fecha; como o conteúdo sai da tela ao fechar, o formulário reabre limpo.
 *
 * Abaixo de 768px, ocupa a tela inteira, rola por dentro e o botão de fechar
 * fica fixo no topo, como o dialog do Projeto.
 */
export function DialogDeContato({ children }: { children: React.ReactNode }) {
  const [aberto, setAberto] = useState(false)
  const [, acao, enviando] = useActionState(
    async (anterior: EstadoDoEnvio, formData: FormData) => {
      const estado = await enviarMensagem(anterior, formData)
      if (estado.tipo === "enviado") {
        setAberto(false)
        toast.success("Mensagem enviada! Vou responder no seu e-mail.")
      }
      return estado
    },
    estadoInicial
  )

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogPortal>
        {/* O conteúdo fica dentro do fundo para que o fundo seja o que rola. */}
        <DialogOverlay className="overflow-y-auto bg-noir-fundo bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--feixe-brilho)_60%,transparent),transparent_60%)] duration-200 supports-backdrop-filter:backdrop-blur-none md:px-[clamp(16px,3vw,48px)] md:py-12">
          <DialogPrimitive.Content
            onPointerDownOutside={ignorarBarraDeRolagem}
            className="relative mx-auto flex min-h-full w-full max-w-[680px] flex-col gap-7 bg-noir-faixa p-5 text-luz shadow-[0_40px_120px_rgb(0_0_0/0.7)] duration-200 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-98 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-98 motion-reduce:animate-none md:min-h-0 md:rounded-2xl md:border md:border-linha-etapa md:p-[clamp(24px,3vw,40px)]">
            {/*
             * Sem altura e antes do cabeçalho, o botão de fechar se sobrepõe
             * ao canto do cabeçalho. Abaixo de 768px, `sticky` o mantém fixo
             * no topo enquanto o conteúdo rola.
             */}
            <div className="sticky top-5 z-10 -mb-7 flex h-0 justify-end md:static">
              <DialogClose
                aria-label="Fechar"
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-noir-faixa/85 text-luz backdrop-blur-sm transition-colors hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
              >
                <XIcon aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </DialogClose>
            </div>

            <div className="flex flex-col gap-2.5 pr-17">
              <DialogTitle className="text-[clamp(32px,3.6vw,44px)] leading-[1.1] font-light tracking-[-0.03em]">
                Vamos{" "}
                <em className="font-serif font-normal text-feixe-suave italic">
                  conversar.
                </em>
              </DialogTitle>
              <DialogDescription className="text-base leading-[1.6] font-normal text-nevoa">
                Conte um pouco sobre o seu projeto. Eu respondo no e-mail que
                você informar.
              </DialogDescription>
            </div>

            <Formulario acao={acao} enviando={enviando} />
          </DialogPrimitive.Content>
        </DialogOverlay>
      </DialogPortal>
    </Dialog>
  )
}

const estiloDoCampo =
  "box-border min-h-12 w-full rounded-[10px] border border-input bg-noir px-4 py-3 text-[15px] font-normal text-luz transition-[border-color,box-shadow] placeholder:text-nevoa-escura focus-visible:border-feixe focus-visible:ring-3 focus-visible:ring-ring/25 focus-visible:outline-none motion-reduce:transition-none"

const estiloDoRotulo = "text-[13px] font-medium text-nevoa-clara"

function Formulario({
  acao,
  enviando,
}: {
  acao: (formData: FormData) => void
  enviando: boolean
}) {
  return (
    <form action={acao} className="flex flex-col gap-5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
        <Campo id="contato-nome" rotulo="Nome">
          <input
            id="contato-nome"
            name="nome"
            type="text"
            required
            autoComplete="name"
            placeholder="Como posso te chamar?"
            className={estiloDoCampo}
          />
        </Campo>
        <Campo id="contato-email" rotulo="E-mail">
          <input
            id="contato-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="voce@empresa.com.br"
            className={estiloDoCampo}
          />
        </Campo>
        <Campo
          id="contato-whatsapp"
          rotulo={
            <>
              WhatsApp{" "}
              <span className="font-normal text-nevoa-escura">(opcional)</span>
            </>
          }
        >
          <input
            id="contato-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(00) 00000-0000"
            className={estiloDoCampo}
          />
        </Campo>
        <Campo id="contato-servico" rotulo="Qual serviço você procura?">
          {/* Começa no placeholder, que não pode ser enviado: o `value` vazio
              não passa no `required`. */}
          <select
            id="contato-servico"
            name="servico"
            required
            defaultValue=""
            className={cn(estiloDoCampo, "cursor-pointer")}
          >
            <option value="" disabled>
              Escolha uma opção
            </option>
            {opcoesDeServico.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.nome}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <Campo id="contato-sobre" rotulo="Sobre o projeto">
        <textarea
          id="contato-sobre"
          name="sobre"
          required
          rows={5}
          placeholder="O que você precisa? Se tiver, conte também o prazo e o orçamento que imagina."
          className={cn(
            estiloDoCampo,
            "min-h-[140px] resize-y leading-[1.6]"
          )}
        />
      </Campo>

      <label className="flex items-start gap-3 text-sm leading-normal font-normal text-nevoa">
        <input
          type="checkbox"
          name="consentimento"
          required
          className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-feixe"
        />
        <span>
          Concordo com o uso dos meus dados para receber o retorno, conforme a{" "}
          <a
            href="/privacidade"
            target="_blank"
            rel="noopener"
            className="text-luz underline underline-offset-3 hover:text-white"
          >
            Política de privacidade
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          .
        </span>
      </label>

      <div className="pt-1">
        <button
          type="submit"
          disabled={enviando}
          className={cn(
            estiloDoCtaPrincipal,
            "cursor-pointer disabled:cursor-wait disabled:opacity-80"
          )}
        >
          {enviando ? (
            <>
              Enviando…
              <Loader2
                aria-hidden="true"
                className="size-4 animate-spin motion-reduce:animate-none"
                strokeWidth={1.5}
              />
            </>
          ) : (
            <>
              Enviar mensagem
              <ArrowRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.5}
              />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function Campo({
  id,
  rotulo,
  children,
}: {
  id: string
  rotulo: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={estiloDoRotulo}>
        {rotulo}
      </label>
      {children}
    </div>
  )
}
