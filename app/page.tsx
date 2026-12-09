import type { Metadata } from "next"

import { Contato } from "@/components/site/contato"
import { Hero } from "@/components/site/hero"
import { Processo } from "@/components/site/processo"
import { Projetos } from "@/components/site/projetos"
import { Servicos } from "@/components/site/servicos"
import { Sobre } from "@/components/site/sobre"
import { subtituloDoHero } from "@/content/hero"
import { site } from "@/content/site"

export const metadata: Metadata = {
  // O template do layout não vale para a página do mesmo segmento.
  title: { absolute: `${site.nome}, ${site.profissao} · ${site.marca}` },
  description: subtituloDoHero,
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <>
      <Hero />
      <Servicos />
      <Projetos />
      <Processo />
      <Sobre />
      <Contato />
    </>
  )
}
