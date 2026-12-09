/**
 * Os 5 Serviços oferecidos, na ordem de exibição. É a mesma fonte da seção
 * Serviços e do campo de Serviço de cada Projeto.
 */
export const servicos = [
  {
    id: "site-institucional",
    nome: "Site institucional",
    descricao:
      "Presença profissional para a sua empresa: páginas claras, rápidas e fáceis de atualizar, prontas para aparecer no Google.",
  },
  {
    id: "landing-page",
    nome: "Landing page",
    descricao:
      "Uma página focada em uma oferta e em uma ação: gerar contatos, vendas ou inscrições.",
  },
  {
    id: "sistema-web",
    nome: "Sistema web",
    descricao:
      "Sistemas sob medida com login e permissões — painéis, áreas do cliente e relatórios — que substituem planilhas e processos manuais.",
  },
  {
    id: "integracoes-e-automacoes",
    nome: "Integrações e automações",
    descricao:
      "Conecto o seu site ou sistema a pagamentos, WhatsApp, e-mail e outras ferramentas, e automatizo tarefas repetitivas.",
  },
  {
    id: "saas",
    nome: "SaaS",
    descricao:
      "Do MVP ao produto: assinaturas, múltiplos usuários e uma base de código preparada para crescer.",
  },
] as const satisfies readonly {
  id: string
  nome: string
  descricao: string
}[]

export type Servico = (typeof servicos)[number]

/** Identificador de um dos 5 Serviços: é o que cada Projeto guarda. */
export type ServicoId = Servico["id"]

/** Nome de exibição de um Serviço a partir do id guardado no Projeto. */
export function nomeDoServico(id: ServicoId): string {
  return nomesDosServicos[id]
}

const nomesDosServicos = Object.fromEntries(
  servicos.map((servico) => [servico.id, servico.nome])
) as Record<ServicoId, string>
