import { Hero } from "@/components/site/hero"
import { Processo } from "@/components/site/processo"
import { Servicos } from "@/components/site/servicos"

export default function Home() {
  return (
    <>
      <Hero />
      <Servicos />
      <Processo />
    </>
  )
}
