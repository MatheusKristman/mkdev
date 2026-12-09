import type { Metadata } from "next"

import { Contato } from "@/components/site/contato"
import { Hero } from "@/components/site/hero"
import { Processo } from "@/components/site/processo"
import { Projetos } from "@/components/site/projetos"
import { Servicos } from "@/components/site/servicos"
import { Sobre } from "@/components/site/sobre"
import { site } from "@/content/site"

export const metadata: Metadata = {
  // O template do layout não vale para a página do mesmo segmento.
  title: { absolute: `${site.nome}, desenvolvedor fullstack · ${site.marca}` },
  description:
    "Sites e sistemas que tiram projetos do papel, acabam com tarefas manuais e deixam o dia a dia do seu negócio mais simples. Atendimento direto e sem complicação.",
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
