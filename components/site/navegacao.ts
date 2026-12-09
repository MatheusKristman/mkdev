import { site } from "@/content/site"
import { montarLinkWhatsApp } from "@/content/whatsapp"

/**
 * Links do menu principal. Apontam para as âncoras da página inicial com a
 * barra na frente ("/#..."), para funcionar também a partir de outras páginas.
 */
export const linksDasSecoes = [
  { href: "/#servicos", rotulo: "Serviços" },
  { href: "/#projetos", rotulo: "Projetos" },
  { href: "/#processo", rotulo: "Processo" },
  { href: "/#sobre", rotulo: "Sobre" },
] as const

/**
 * Destino de todos os botões de contato ("Fale comigo", "Solicitar orçamento",
 * "Conte sua ideia"): a conversa no WhatsApp com a mensagem pronta. É um link
 * externo, então os botões usam `<a>` comum e abrem em nova aba.
 */
export const linkDeContato = {
  href: montarLinkWhatsApp(site.whatsapp.numero, site.whatsapp.mensagem),
  rotulo: "Fale comigo",
} as const

/**
 * Seção do link quando a URL já está nela (mesma página e mesmo hash). Nesse
 * caso o Next não navega nem rola, então o clique precisa rolar por conta
 * própria. Devolve `null` quando o Next cuida da navegação.
 */
export function secaoJaNaUrl(
  href: string,
  atual: { pathname: string; hash: string }
): string | null {
  const [pathname, hash] = href.split("#")
  if (!hash) return null
  const mesmaUrl = atual.pathname === pathname && atual.hash === `#${hash}`
  return mesmaUrl ? hash : null
}

/** Id da seção para onde o link aponta ("/#sobre" → "sobre"). */
export function idDaSecao(href: string): string {
  return href.split("#")[1] ?? ""
}

/**
 * Seção do menu que está ativa enquanto o visitante rola a página inicial, ou
 * `null` se nenhuma. `cruzando` são os ids das seções que cruzam a linha de
 * ativação. Seções sem link no menu são ignoradas e, na transição entre duas,
 * vence a de cima: os links estão na ordem da página.
 */
export function escolherSecaoAtiva(
  cruzando: readonly string[],
  links: readonly { href: string }[]
): string | null {
  const ids = links.map((link) => idDaSecao(link.href))
  return ids.find((id) => cruzando.includes(id)) ?? null
}
