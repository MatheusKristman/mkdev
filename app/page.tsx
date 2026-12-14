import type { Metadata } from "next"

import { Contato } from "@/components/site/contato"
import { EntradaDasPecas } from "@/components/site/entrada-das-pecas"
import { Hero } from "@/components/site/hero"
import { Processo } from "@/components/site/processo"
import { Projetos } from "@/components/site/projetos"
import { Servicos } from "@/components/site/servicos"
import { Sobre } from "@/components/site/sobre"
import { subtituloDoHero } from "@/content/hero"

export const metadata: Metadata = {
  // Sem título próprio: a inicial usa o padrão do layout, só a marca.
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
      <EntradaDasPecas />
    </>
  )
}
