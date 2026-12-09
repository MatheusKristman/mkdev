import { site } from "@/content/site"

import { LinkDaPagina } from "./link-da-pagina"
import { LogoComLink } from "./logo"

const estiloDoLink =
  "text-nevoa transition-colors hover:text-white motion-reduce:transition-none"

const redes = [
  { href: site.redes.linkedin, rotulo: "LinkedIn" },
  { href: site.redes.github, rotulo: "GitHub" },
]

export function Rodape() {
  return (
    <footer className="border-t border-linha px-[clamp(20px,4vw,48px)] py-9">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 text-sm leading-[normal] text-nevoa-escura">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
          <LogoComLink tamanho="rodape" />
          <span
            aria-hidden="true"
            className="size-1 rounded-full bg-nevoa-escura/60"
          />
          <span>
            © 2026 {site.marca} · {site.nome}
          </span>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-6">
          {redes.map((rede) => (
            <a
              key={rede.rotulo}
              href={rede.href}
              target="_blank"
              rel="noopener noreferrer"
              className={estiloDoLink}
            >
              {rede.rotulo}
            </a>
          ))}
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
