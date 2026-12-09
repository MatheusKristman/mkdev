import Link from "next/link"

import { site } from "@/content/site"

import { LinkDaPagina } from "./link-da-pagina"
import { Logo } from "./logo"

const estiloDoLink =
  "text-nevoa transition-colors hover:text-white motion-reduce:transition-none"

export function Rodape() {
  return (
    <footer className="border-t border-linha px-[clamp(20px,4vw,48px)] py-9">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 text-sm leading-[normal] text-nevoa-escura">
        <Link href="/" aria-label="MKDev — início" className="flex">
          <Logo tamanho="rodape" />
        </Link>
        <span>
          © 2026 {site.marca} · {site.nome}
        </span>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-6">
          <a
            href={site.redes.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={estiloDoLink}
          >
            LinkedIn
          </a>
          <a
            href={site.redes.github}
            target="_blank"
            rel="noopener noreferrer"
            className={estiloDoLink}
          >
            GitHub
          </a>
          <LinkDaPagina href="/termos" className={estiloDoLink}>
            Termos e condições
          </LinkDaPagina>
          <LinkDaPagina href="/privacidade" className={estiloDoLink}>
            Política de privacidade
          </LinkDaPagina>
        </nav>
      </div>
    </footer>
  )
}
