import { Contato } from "@/components/site/contato"
import { Hero } from "@/components/site/hero"
import { Processo } from "@/components/site/processo"
import { Projetos } from "@/components/site/projetos"
import { Servicos } from "@/components/site/servicos"
import { Sobre } from "@/components/site/sobre"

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
