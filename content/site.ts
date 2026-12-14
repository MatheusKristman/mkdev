import type { StaticImageData } from "next/image"

import printDoHero1 from "./imagens/print-do-hero-1.png"
import printDoHero2 from "./imagens/print-do-hero-2.png"
import printDoHero3 from "./imagens/print-do-hero-3.png"

/**
 * Configuração do site: o único lugar com os dados pessoais e configuráveis.
 *
 * Os valores abaixo ainda são placeholders e devem ser trocados pelos dados
 * reais (inclusive as imagens em `content/imagens/`). As imagens entram por
 * import estático: um caminho errado quebra o build em vez de publicar uma
 * imagem quebrada.
 */

export type Imagem = {
  src: StaticImageData
  alt: string
}

/** Uma das telas que se revezam nas janelas do mockup do hero. */
export type PrintDoHero = Imagem & {
  /** Domínio exibido na barra da janela central quando este print está nela. */
  dominio: string
}

export type ConfiguracaoDoSite = {
  /** Nome da marca, usado no título das páginas e no rodapé. */
  marca: string
  /** Nome completo do Matheus. */
  nome: string
  /** Como ele se apresenta, depois do nome, no título e na prévia do site. */
  profissao: string
  /** Endereço público do site, com protocolo. Base das URLs absolutas (SEO). */
  dominio: string
  email: string
  whatsapp: {
    /** Número em qualquer formato; o link usa só os dígitos (com DDI e DDD). */
    numero: string
    /** Mensagem que já aparece escrita ao abrir a conversa. */
    mensagem: string
  }
  redes: {
    linkedin: string
    github: string
  }
  hero: {
    /**
     * Os três Prints do hero, em ordem e independentes dos Projetos. O 1º abre
     * na janela central, o 2º à direita e o 3º à esquerda.
     */
    prints: readonly [PrintDoHero, PrintDoHero, PrintDoHero]
  }
  termos: {
    /** Como o pagamento é dividido, no meio de uma frase da seção de pagamento. */
    formaDePagamento: string
    /** Dias de suporte para corrigir erros após a entrega. */
    diasDeSuporte: number
    /** Data da última atualização, no formato AAAA-MM-DD. */
    atualizadoEm: string
  }
  privacidade: {
    /** Data da última atualização, no formato AAAA-MM-DD. */
    atualizadoEm: string
  }
}

export const site: ConfiguracaoDoSite = {
  marca: "MKDev",
  nome: "Matheus Kristman",
  profissao: "desenvolvedor fullstack",
  dominio: "https://www.mkdevsolutions.com.br",
  email: "contato@mkdevsolutions.com.br",
  whatsapp: {
    numero: "+55 (11) 91004-1998",
    mensagem:
      "Olá, Matheus! Vim pelo seu site e quero conversar sobre um projeto.",
  },
  redes: {
    linkedin: "https://www.linkedin.com/in/matheus-kristman",
    github: "https://github.com/MatheusKristman",
  },
  hero: {
    prints: [
      {
        src: printDoHero1,
        alt: "Tela inicial de um projeto entregue",
        dominio: "mkdevsolutions.com.br",
      },
      {
        src: printDoHero2,
        alt: "Tela de outro projeto entregue",
        dominio: "mkdevsolutions.com.br",
      },
      {
        src: printDoHero3,
        alt: "Tela de um projeto entregue",
        dominio: "mkdevsolutions.com.br",
      },
    ],
  },
  termos: {
    formaDePagamento: "50% na aprovação e o restante na entrega",
    diasDeSuporte: 30,
    atualizadoEm: "2026-12-08",
  },
  privacidade: {
    atualizadoEm: "2026-12-09",
  },
}
