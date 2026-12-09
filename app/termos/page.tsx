import type { Metadata } from "next"

import { PaginaLegal } from "@/components/site/pagina-legal"
import { secoesDosTermos } from "@/content/paginas-legais"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Termos e condições",
  description: `Regras de orçamento, pagamento, prazos, propriedade e suporte dos serviços de desenvolvimento da ${site.marca}.`,
  alternates: { canonical: "/termos" },
}

export default function Termos() {
  return (
    <PaginaLegal
      titulo="Termos e"
      enfase="condições"
      subtitulo="Regras simples e claras para trabalharmos juntos, sem letras miúdas."
      atualizadoEm={site.termos.atualizadoEm}
      secoes={secoesDosTermos}
    />
  )
}
