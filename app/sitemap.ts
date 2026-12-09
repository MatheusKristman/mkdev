import type { MetadataRoute } from "next"

import { site } from "@/content/site"

/**
 * Páginas indexáveis: a inicial e as legais (a 404 fica de fora). As legais
 * informam a data de atualização que já aparece no texto delas.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: urlAbsoluta("/") },
    { url: urlAbsoluta("/termos"), lastModified: site.termos.atualizadoEm },
    {
      url: urlAbsoluta("/privacidade"),
      lastModified: site.privacidade.atualizadoEm,
    },
  ]
}

function urlAbsoluta(caminho: string): string {
  return new URL(caminho, site.dominio).toString()
}
