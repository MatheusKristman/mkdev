import type { StaticImageData } from "next/image"

import heroDestaque from "./imagens/hero-destaque.png"
import heroDireita from "./imagens/hero-direita.png"
import heroEsquerda from "./imagens/hero-esquerda.png"
import sobreFoto from "./imagens/sobre-foto.png"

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
    /** Domínio exibido na barra da janela central do mockup. */
    dominioDoMockup: string
    prints: {
      central: Imagem
      esquerda: Imagem
      direita: Imagem
    }
  }
  sobre: {
    foto: Imagem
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
  dominio: "https://seu-dominio.com.br",
  email: "seu-email@dominio.com",
  whatsapp: {
    numero: "+55 (00) 00000-0000",
    mensagem:
      "Olá, Matheus! Vim pelo seu site e quero conversar sobre um projeto.",
  },
  redes: {
    linkedin: "https://www.linkedin.com/in/seu-perfil",
    github: "https://github.com/seu-usuario",
  },
  hero: {
    dominioDoMockup: "dominio-do-projeto.com.br",
    prints: {
      central: { src: heroDestaque, alt: "Tela inicial de um projeto entregue" },
      esquerda: { src: heroEsquerda, alt: "Tela de um projeto entregue" },
      direita: { src: heroDireita, alt: "Tela de outro projeto entregue" },
    },
  },
  sobre: {
    foto: { src: sobreFoto, alt: "Foto de Matheus Kristman" },
  },
  termos: {
    formaDePagamento: "50% na aprovação e o restante na entrega",
    diasDeSuporte: 30,
    atualizadoEm: "2026-12-08",
  },
  privacidade: {
    atualizadoEm: "2026-12-08",
  },
}
