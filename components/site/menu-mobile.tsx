"use client"

import { MenuIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { linkDeContato, linksDasSecoes } from "./navegacao"

/** Menu hambúrguer: substitui a navegação do header abaixo de 768px. */
export function MenuMobile() {
  return (
    <Sheet>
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

      <SheetContent className="gap-0 border-linha bg-noir px-6 pt-20 pb-8">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Principal" className="flex flex-1 flex-col">
          <ul className="flex flex-col">
            {linksDasSecoes.map((link) => (
              <li key={link.href} className="border-b border-linha">
                <SheetClose asChild>
                  <Link
                    href={link.href}
                    className="flex min-h-14 items-center text-xl font-normal text-nevoa-clara transition-colors hover:text-white motion-reduce:transition-none"
                  >
                    {link.rotulo}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
          <SheetClose asChild>
            <a
              href={linkDeContato.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-13 items-center justify-center rounded-full border border-input px-7 text-base font-normal text-luz transition-colors hover:text-white motion-reduce:transition-none"
            >
              {linkDeContato.rotulo}
            </a>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
