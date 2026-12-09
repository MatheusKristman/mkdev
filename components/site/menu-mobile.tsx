"use client"

import { MenuIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useRef, useState, type MouseEvent } from "react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { LinkDaSecao, rolarSeJaEstiverNaSecao } from "./link-da-secao"
import { linkDeContato, linksDasSecoes } from "./navegacao"

/** Menu hambúrguer: substitui a navegação do header abaixo de 768px. */
export function MenuMobile() {
  const router = useRouter()
  const [aberto, setAberto] = useState(false)
  // Seção escolhida no menu, à espera de o Sheet terminar de fechar.
  const destino = useRef<string | null>(null)

  // Enquanto o Sheet está aberto a rolagem da página fica travada, e destravá-la
  // ao fechar cancela uma rolagem já em andamento. Por isso o clique só fecha o
  // menu e guarda o destino; a navegação acontece depois do fechamento.
  function escolherSecao(evento: MouseEvent<HTMLAnchorElement>, href: string) {
    evento.preventDefault()
    destino.current = href
    setAberto(false)
  }

  function aoTerminarDeFechar() {
    const href = destino.current
    if (!href) return
    destino.current = null
    // Espera a trava de rolagem do Sheet sair antes de navegar. Se a URL já
    // está na seção, o Next não rolaria, então a rolagem é feita aqui.
    setTimeout(() => {
      if (!rolarSeJaEstiverNaSecao(href)) router.push(href)
    })
  }

  return (
    <Sheet open={aberto} onOpenChange={setAberto}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Abrir menu"
          className="size-11 md:hidden [&_svg:not([class*='size-'])]:size-6"
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>

      <SheetContent
        onCloseAutoFocus={aoTerminarDeFechar}
        className="gap-0 border-linha bg-noir px-6 pt-20 pb-8"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Principal" className="min-h-0 flex-1 overflow-y-auto">
          <ul className="flex flex-col">
            {linksDasSecoes.map((link) => (
              <li key={link.href} className="border-b border-linha">
                <LinkDaSecao
                  href={link.href}
                  aoEscolher={escolherSecao}
                  className="flex min-h-14 items-center text-xl font-normal text-nevoa-clara transition-colors hover:text-white motion-reduce:transition-none"
                >
                  {link.rotulo}
                </LinkDaSecao>
              </li>
            ))}
          </ul>
        </nav>
        {/* Fora do <nav>: o contato fica fixo no pé do menu, separado das seções. */}
        <SheetFooter className="p-0 pt-6">
          <SheetClose asChild>
            <a
              href={linkDeContato.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center rounded-full border border-input px-7 text-base font-normal text-luz transition-colors hover:text-white motion-reduce:transition-none"
            >
              {linkDeContato.rotulo}
            </a>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
