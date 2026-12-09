import Link from "next/link"

import { Logo } from "./logo"
import { MenuMobile } from "./menu-mobile"
import { linkDeContato, linksDasSecoes } from "./navegacao"

export function Header() {
  return (
    <header className="relative z-2 px-[clamp(20px,4vw,48px)] py-7">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5">
      <Link href="/" aria-label="MKDev — início" className="flex">
        <Logo />
      </Link>

      <nav
        aria-label="Principal"
        className="hidden flex-wrap items-center gap-x-8 gap-y-2 text-[15px] leading-[normal] font-normal md:flex"
      >
        {linksDasSecoes.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-nevoa-clara transition-colors hover:text-white motion-reduce:transition-none"
          >
            {link.rotulo}
          </Link>
        ))}
        <Link
          href={linkDeContato.href}
          className="inline-flex min-h-[46px] items-center rounded-full border border-input px-5 text-luz transition-colors hover:text-white motion-reduce:transition-none"
        >
          {linkDeContato.rotulo}
        </Link>
      </nav>

        <MenuMobile />
      </div>
    </header>
  )
}
