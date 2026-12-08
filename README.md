# MKDev

Portfólio de Matheus Kristman — Next.js (App Router), Tailwind CSS v4 e shadcn/ui.

- **Design:** [`DESIGN.md`](./DESIGN.md) — tokens, componentes e regras visuais.
- **Conteúdo:** [`CONTEUDO.md`](./CONTEUDO.md) — todos os textos do site.

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

## Tokens no Tailwind

| DESIGN.md               | Classe                                         |
| ----------------------- | ---------------------------------------------- |
| Cores                   | `bg-bg`, `bg-surface`, `bg-surface-2`, `border-border`, `border-border-strong`, `text-text`, `text-text-2`, `text-text-3`, `text-accent`, `text-on-light` |
| Escala tipográfica      | `text-display`, `text-h2`, `text-h3`, `text-body-lg`, `text-body`, `text-small`, `text-caption` |
| Fontes                  | `font-sans` (Geist), `font-serif` / `emphasis` (Instrument Serif itálico) |
| Raio                    | `rounded-sm` (8px), `rounded-md` (16px), `rounded-pill` |
| Layout                  | `container-page` (1200px + padding lateral), `section-y` (80/128px) |
| Movimento               | `transition` usa 200ms + `ease-brand` por padrão |

> `--accent` é o azul do DESIGN.md. Ao adicionar componentes do shadcn, troque
> hovers `bg-accent` por `bg-surface-2`.
