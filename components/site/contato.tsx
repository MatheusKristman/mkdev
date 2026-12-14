import { Mail } from "lucide-react"

import { site } from "@/content/site"
import { montarLinkWhatsApp } from "@/content/whatsapp"
import { cn } from "@/lib/utils"

import { Brilho } from "./brilho"
import { DialogDeContato } from "./dialog-de-contato"
import { peca } from "./marca-da-entrada"

const estiloDoBotao =
  "inline-flex min-h-[52px] max-w-full items-center rounded-full px-7 text-base leading-[normal] transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"

/**
 * Seção "05 — Contato": WhatsApp com a mensagem pronta ou e-mail. O botão de
 * e-mail abre o modal com o formulário de contato, que envia a Mensagem ao
 * Matheus pelo servidor. É o único lugar do site que abre esse modal.
 * Peças da entrada, nessa ordem: rótulo, título, texto e os dois botões juntos.
 */
export function Contato() {
  const linkDoWhatsApp = montarLinkWhatsApp(
    site.whatsapp.numero,
    site.whatsapp.mensagem
  )

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="relative overflow-clip px-[clamp(20px,4vw,48px)] py-40"
    >
      <Brilho className="bottom-[-320px] h-[700px] w-[1000px]" />

      <div className="relative mx-auto flex max-w-[900px] flex-col items-center gap-8 text-center">
        <p
          {...peca}
          className="text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase"
        >
          05 — Contato
        </p>
        <h2
          {...peca}
          id="contato-titulo"
          className="text-[clamp(40px,5.6vw,80px)] leading-[1.04] font-light tracking-[-0.035em] text-balance"
        >
          Tem uma ideia?{" "}
          <em className="font-serif font-normal text-feixe-suave italic">
            Vamos conversar.
          </em>
        </h2>
        <p
          {...peca}
          className="max-w-[520px] text-lg leading-[1.6] font-normal text-nevoa"
        >
          Conte o que você precisa. Respondo com perguntas, ideias e um
          orçamento sem compromisso.
        </p>

        <div
          {...peca}
          className="flex max-w-full flex-wrap justify-center gap-3.5"
        >
          <a
            href={linkDoWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              estiloDoBotao,
              "bg-luz font-medium text-noir shadow-[0_0_40px_var(--feixe-brilho)] hover:bg-white"
            )}
          >
            Falar no WhatsApp
          </a>
          <DialogDeContato>
            <button
              type="button"
              className={cn(
                estiloDoBotao,
                "cursor-pointer gap-2.5 border border-input font-normal text-luz hover:text-white"
              )}
            >
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Enviar um e-mail
            </button>
          </DialogDeContato>
        </div>
      </div>
    </section>
  )
}
