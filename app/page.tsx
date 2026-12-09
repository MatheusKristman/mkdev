import { Hero } from "@/components/site/hero"
import { Processo } from "@/components/site/processo"
import { Projetos } from "@/components/site/projetos"
import { Servicos } from "@/components/site/servicos"

export default function Home() {
  return (
    <>
      <Hero />
      <Servicos />
      <Projetos />
      <Processo />
    </>
  )
}
