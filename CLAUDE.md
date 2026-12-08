# CLAUDE.md — MKDev

## Idioma

**Sempre responda em português (pt-BR)**: respostas, explicações, perguntas, resumos,
comentários de código e mensagens de commit. Termos técnicos e nomes de código
(componentes, funções, classes) podem ficar em inglês.

## Sobre o projeto

Portfólio de Matheus Kristman (MKDev), desenvolvedor fullstack. Site de uma página
(Hero, Serviços, Projetos, Processo, Sobre, Contato, Footer) para captar clientes
de sites institucionais, landing pages, sistemas web, plataformas e SaaS.

Este é um **redesign do zero** na branch `redesign`: não reaproveite código do site
antigo (que ainda existe no histórico do git).

## Fontes da verdade

Leia antes de qualquer tarefa de UI:

- **`DESIGN.md`**: tokens, componentes, layout, movimento, acessibilidade e o que é proibido.
  Se algo não estiver lá, não invente: pergunte ou proponha uma adição ao documento.
- **`CONTEUDO.md`**: todos os textos do site. Não invente copy; se faltar texto, use `[TODO: ...]`.
  Itens `[CONFIRMAR]` precisam de revisão antes de publicar.

## Stack

- Next.js 16 (App Router, TypeScript): veja `AGENTS.md`. Esta versão tem mudanças
  em relação ao que você conhece; consulte `node_modules/next/dist/docs/` antes de usar APIs.
- Tailwind CSS v4: tokens definidos em `app/globals.css` (não há `tailwind.config`).
- shadcn/ui (estilo `radix-nova`, ícones Lucide). Componentes em `components/ui/`.
- `cn` vem do pacote `cn` (substitui clsx + tailwind-merge), configurado em `lib/utils.ts`.
- Gerenciador de pacotes: **pnpm**.

## Comandos

```bash
pnpm dev     # servidor de desenvolvimento
pnpm build   # build de produção
pnpm lint    # ESLint
pnpm dlx shadcn@latest add <componente>
```

## Regras de código

- Use **apenas** os tokens do `app/globals.css`. Nada de hex, `px` soltos de fonte,
  `text-[...]`/`bg-[...]` arbitrários ou fontes fora de Geist / Instrument Serif.
  - Cores: `bg-bg`, `bg-surface`, `bg-surface-2`, `border-border`, `border-border-strong`,
    `text-text`, `text-text-2`, `text-text-3`, `text-accent`, `text-on-light`.
  - Tipografia: `text-display`, `text-h2`, `text-h3`, `text-body-lg`, `text-body`,
    `text-small`, `text-caption`. Palavra em itálico nos títulos: classe `emphasis`.
  - Raio: `rounded-sm`, `rounded-md`, `rounded-pill`.
  - Layout: `container-page`, `section-y`.
- Se um token novo for necessário, adicione ao `DESIGN.md` **e** ao `app/globals.css`,
  e registre no `lib/utils.ts` se for cor, raio ou tamanho de texto.
- **Atenção ao `--accent`**: no DESIGN.md é o azul da "luz". Ao adicionar um componente
  shadcn, troque hovers `bg-accent` / `focus:bg-accent` por `bg-surface-2` e remova
  sombras (`shadow-*`): o design não usa sombras.
- Componentes reutilizáveis vão em `components/ui/` e devem ser documentados em `/styleguide`.
- Mobile first; testar em **390px** e **1440px**.

## Agent skills

### Issue tracker

Issues e specs ficam como arquivos markdown em `.scratch/<feature>/` neste repositório (ignorado pelo git). See `docs/agents/issue-tracker.md`.

### Triage labels

Rótulos padrão (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), registrados na linha `Status:` de cada issue. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` e `docs/adr/` na raiz (criados sob demanda). See `docs/agents/domain.md`.
