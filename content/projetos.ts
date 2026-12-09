import exemplo1Foto1 from "./imagens/projetos/projeto-exemplo-1-1.png"
import exemplo1Foto2 from "./imagens/projetos/projeto-exemplo-1-2.png"
import exemplo2Foto1 from "./imagens/projetos/projeto-exemplo-2-1.png"
import type { ServicoId } from "./servicos"
import type { Imagem } from "./site"

/**
 * Um trabalho já entregue a um cliente e exibido no portfólio.
 *
 * Para adicionar um Projeto, acrescente um item à lista `projetos` e coloque as
 * fotos em `content/imagens/projetos/`. As fotos entram por import estático:
 * um caminho errado quebra o build.
 */
export type Projeto = {
  nome: string
  /** Identificador único, em minúsculas e com hífens. */
  slug: string
  /** Um dos 5 Serviços. */
  servico: ServicoId
  ano: number
  /** Frase curta sobre o resultado, exibida no card. */
  resultado: string
  /** Texto de "Sobre o projeto": o problema do cliente. */
  sobre: string
  /** Texto de "Como foi pensado": o raciocínio por trás da solução. */
  comoFoiPensado: string
  cliente: string
  /** De 1 a N fotos; a primeira é a capa do card. */
  fotos: readonly [Imagem, ...Imagem[]]
  /** Endereço público do Projeto; sem ele, não há botão "Visitar projeto". */
  url?: string
  /**
   * Marca o Projeto em destaque quando há 3 ou mais. Se nenhum for marcado,
   * o primeiro da lista é o destaque; se mais de um for, vale o primeiro.
   */
  destaque?: boolean
}

/** Os Projetos, na ordem de exibição. Ainda são placeholders. */
export const projetos: readonly Projeto[] = [
  {
    nome: "Projeto de exemplo 1",
    slug: "projeto-exemplo-1",
    servico: "sistema-web",
    ano: 2026,
    resultado:
      "Uma frase sobre o resultado que o projeto trouxe para o cliente.",
    sobre:
      "Duas ou três frases sobre o cliente e o problema que ele precisava resolver.",
    comoFoiPensado:
      "Duas ou três frases sobre as decisões do projeto e por que elas resolvem o problema.",
    cliente: "Nome do cliente",
    fotos: [
      { src: exemplo1Foto1, alt: "Tela inicial do Projeto de exemplo 1" },
      { src: exemplo1Foto2, alt: "Outra tela do Projeto de exemplo 1" },
    ],
    url: "https://dominio-do-projeto.com.br",
  },
  {
    nome: "Projeto de exemplo 2",
    slug: "projeto-exemplo-2",
    servico: "site-institucional",
    ano: 2025,
    resultado:
      "Uma frase sobre o resultado que o projeto trouxe para o cliente.",
    sobre:
      "Duas ou três frases sobre o cliente e o problema que ele precisava resolver.",
    comoFoiPensado:
      "Duas ou três frases sobre as decisões do projeto e por que elas resolvem o problema.",
    cliente: "Nome do cliente",
    fotos: [{ src: exemplo2Foto1, alt: "Tela inicial do Projeto de exemplo 2" }],
  },
]
