import type { Metadata } from "next"

import { PaginaLegal } from "@/components/site/pagina-legal"
import { secoesDaPrivacidade } from "@/content/paginas-legais"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: `Como a ${site.marca} usa e protege os dados de quem entra em contato. O site não usa cookies de rastreamento.`,
  alternates: { canonical: "/privacidade" },
}

export default function Privacidade() {
  return (
    <PaginaLegal
      titulo="Política de"
      enfase="privacidade"
      subtitulo="Como seus dados são usados e protegidos quando você entra em contato comigo."
      atualizadoEm={site.privacidade.atualizadoEm}
      secoes={secoesDaPrivacidade}
    />
  )
}
