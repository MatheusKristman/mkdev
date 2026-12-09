import { CascaDoHeader } from "./casca-do-header"
import { LinkDaSecao } from "./link-da-secao"
import { LogoComLink } from "./logo"
import { MenuMobile } from "./menu-mobile"
import { linkDeContato, linksDasSecoes } from "./navegacao"

/**
 * Header fixo no topo. No topo da página é transparente; fora dele fica mais
 * baixo (py-7 → py-4) e ganha fundo, desfoque e a linha embaixo. A margem
 * inferior cresce o mesmo que o padding diminui, então a altura no fluxo não
 * muda e o conteúdo não pula. A linha é uma sombra para não somar 1px.
 */
export function Header() {
  return (
    <CascaDoHeader className="sticky top-0 z-40 px-[clamp(20px,4vw,48px)] py-7 transition-[padding,margin,background-color,box-shadow,backdrop-filter] duration-300 ease-out motion-reduce:transition-none data-rolado:mb-6 data-rolado:bg-noir/80 data-rolado:py-4 data-rolado:shadow-[inset_0_-1px_0_var(--linha)] data-rolado:backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5">
        <LogoComLink />

        <nav
          aria-label="Principal"
          className="hidden flex-wrap items-center gap-x-8 gap-y-2 text-[15px] leading-[normal] font-normal md:flex"
        >
          {linksDasSecoes.map((link) => (
            <LinkDaSecao
              key={link.href}
              href={link.href}
              className="text-nevoa-clara transition-colors hover:text-white motion-reduce:transition-none"
            >
              {link.rotulo}
            </LinkDaSecao>
          ))}
          <a
            href={linkDeContato.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center rounded-full border border-input px-5 text-luz transition-colors hover:text-white motion-reduce:transition-none"
          >
            {linkDeContato.rotulo}
          </a>
        </nav>

        <MenuMobile />
      </div>
    </CascaDoHeader>
  )
}
