import { site } from "./site"

/**
 * Textos das páginas "Termos e condições" e "Política de privacidade", na
 * ordem de exibição (a numeração vem da posição). Os trechos variáveis, como
 * e-mail, forma de pagamento e dias de suporte, vêm da configuração do site.
 */

export type SecaoLegal = {
  titulo: string
  texto: string
}

const { diasDeSuporte, formaDePagamento } = site.termos

export const secoesDosTermos: readonly SecaoLegal[] = [
  {
    titulo: "Sobre estes termos",
    texto: `Estes termos explicam como funcionam os serviços de desenvolvimento oferecidos pela ${site.marca}, de ${site.nome}. Ao aprovar uma proposta ou contratar um serviço, você concorda com as condições abaixo.`,
  },
  {
    titulo: "Serviços",
    texto:
      "Desenvolvo sites institucionais, landing pages, sistemas web, integrações e SaaS. O que está incluído em cada projeto, como páginas, funcionalidades e número de revisões, é descrito na proposta enviada antes do início.",
  },
  {
    titulo: "Orçamento e pagamento",
    texto: `Cada projeto tem uma proposta com escopo, valor e prazo. O pagamento segue o combinado na proposta: ${formaDePagamento}. Pedidos fora do escopo são orçados à parte antes de serem feitos.`,
  },
  {
    titulo: "Prazos e entregas",
    texto:
      "O prazo começa a contar depois da aprovação da proposta e do recebimento dos materiais necessários, como textos, imagens e acessos. Atrasos no envio desses materiais podem alterar a data de entrega.",
  },
  {
    titulo: "Responsabilidades do cliente",
    texto:
      "Você é responsável pelos textos, imagens e marcas que enviar para o projeto, e garante que tem o direito de usá-los. Também cabe a você responder às revisões dentro do prazo combinado.",
  },
  {
    titulo: "Propriedade do projeto",
    texto:
      "Após o pagamento integral, o site ou sistema entregue passa a ser seu. Posso exibir o projeto no meu portfólio, a menos que você peça o contrário por escrito.",
  },
  {
    titulo: "Hospedagem, domínio e serviços de terceiros",
    texto:
      "Hospedagem, domínio e ferramentas de terceiros, como meios de pagamento, são contratados em nome do cliente, salvo combinado diferente. Não sou responsável por falhas ou mudanças desses serviços.",
  },
  {
    titulo: "Suporte após a entrega",
    texto: `Após a entrega, há ${diasDeSuporte} ${diasDeSuporte === 1 ? "dia" : "dias"} de suporte para corrigir erros do que foi desenvolvido. Melhorias, novas funcionalidades e manutenção contínua podem ser contratadas à parte.`,
  },
  {
    titulo: "Cancelamento",
    texto:
      "O projeto pode ser cancelado por qualquer uma das partes. Nesse caso, é cobrado o trabalho já realizado até a data do cancelamento, conforme a proposta.",
  },
  {
    titulo: "Privacidade",
    texto:
      "As informações que você compartilha comigo são usadas apenas para o projeto e não são repassadas a terceiros, exceto quando necessário para executar o serviço.",
  },
  {
    titulo: "Contato",
    texto: `Dúvidas sobre estes termos podem ser enviadas para ${site.email}.`,
  },
]

export const secoesDaPrivacidade: readonly SecaoLegal[] = [
  {
    titulo: "Quem é o responsável",
    texto: `Este site é mantido por ${site.nome} (${site.marca}), responsável pelos dados pessoais tratados aqui. Para qualquer assunto sobre privacidade, escreva para ${site.email}.`,
  },
  {
    titulo: "Quais dados eu coleto",
    texto:
      "Coleto apenas os dados que você mesmo envia ao entrar em contato, pelo WhatsApp, por e-mail ou pelo formulário de contato do site. No formulário, são o seu nome, o seu e-mail, o seu WhatsApp (só se você quiser informar), o serviço que você procura e o texto sobre o seu projeto. O site também usa o Vercel Analytics, que coleta dados de navegação anônimos e não usa cookies de rastreamento.",
  },
  {
    titulo: "Para que uso esses dados",
    texto:
      "Uso seus dados para responder ao seu contato, preparar orçamentos, executar o projeto contratado e manter a comunicação durante e depois da entrega. Não uso seus dados para nenhuma outra finalidade sem avisar antes.",
  },
  {
    titulo: "Base legal",
    texto:
      "O tratamento segue a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018) e se apoia no seu consentimento, na preparação e execução de um contrato com você e no legítimo interesse de responder a quem me procura.",
  },
  {
    titulo: "Compartilhamento",
    texto:
      "Não vendo nem alugo seus dados. Eles podem passar por ferramentas usadas no dia a dia do trabalho, como WhatsApp, serviço de e-mail e hospedagem do site, apenas na medida necessária para o atendimento. As mensagens do formulário de contato chegam até mim pelo Resend, uma ferramenta de envio de e-mails com servidores fora do Brasil. O Resend e outras ferramentas citadas aqui, como a hospedagem do site, podem tratar seus dados em outro país, o que a LGPD chama de transferência internacional de dados.",
  },
  {
    titulo: "Cookies",
    texto:
      "Para medir as visitas, o site usa o Vercel Analytics, que coleta dados de navegação anônimos e não usa cookies de rastreamento.",
  },
  {
    titulo: "Por quanto tempo guardo",
    texto:
      "Guardo seus dados enquanto houver conversa ou projeto em andamento, e depois pelo tempo exigido por lei, como para obrigações fiscais. Fora isso, eles são apagados. Os registros que ficam nas ferramentas citadas em Compartilhamento, como o Resend, seguem os prazos de cada uma.",
  },
  {
    titulo: "Seus direitos",
    texto:
      "Você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados, saber com quem foram compartilhados e retirar o seu consentimento. É só enviar um e-mail. Você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).",
  },
  {
    titulo: "Segurança",
    texto:
      "Adoto cuidados razoáveis para proteger seus dados contra acesso indevido, perda ou alteração, como acesso restrito e uso de ferramentas confiáveis.",
  },
  {
    titulo: "Mudanças nesta política",
    texto:
      "Esta política pode ser atualizada. Quando isso acontecer, a data no topo da página será alterada.",
  },
  {
    titulo: "Contato",
    texto: `Dúvidas ou pedidos sobre seus dados podem ser enviados para ${site.email}.`,
  },
]
