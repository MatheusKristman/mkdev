# CLAUDE.md — MKDev

## Idioma

**Sempre responda em português (pt-BR)**: respostas, explicações, perguntas, resumos,
comentários de código e mensagens de commit. Termos técnicos e nomes de código
(componentes, funções, classes) podem ficar em inglês.

## Sobre o projeto

Portfólio de Matheus Kristman (MKDev), desenvolvedor fullstack.

Este é um **redesign do zero** na branch `redesigned`: não reaproveite código do site
antigo (que ainda existe no histórico do git). O design ainda não foi definido.

## Stack

- Next.js 16 (App Router, TypeScript): veja `AGENTS.md`. Esta versão tem mudanças
  em relação ao que você conhece; consulte `node_modules/next/dist/docs/` antes de usar APIs.
- Tailwind CSS v4: tema definido em `app/globals.css` (não há `tailwind.config`).
- shadcn/ui (estilo `radix-nova`, ícones Lucide). Componentes em `components/ui/`.
- Gerenciador de pacotes: **pnpm**.

## Comandos

```bash
pnpm dev     # servidor de desenvolvimento
pnpm build   # build de produção
pnpm lint    # ESLint
pnpm dlx shadcn@latest add <componente>
```

## Agent skills

### Issue tracker

Issues e specs ficam como arquivos markdown em `.scratch/<feature>/` neste repositório (ignorado pelo git). See `docs/agents/issue-tracker.md`.

### Triage labels

Rótulos padrão (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), registrados na linha `Status:` de cada issue. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` e `docs/adr/` na raiz (criados sob demanda). See `docs/agents/domain.md`.

### Implementação

Implementar somente quando eu explicitamente falar para implementar ou usar a skill `/implement`.