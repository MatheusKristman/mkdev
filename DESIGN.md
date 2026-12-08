# DESIGN.md — MKDev (direção: Noir com luz)

> Fonte única da verdade visual do portfólio. Toda decisão de cor, fonte,
> espaçamento e efeito sai daqui. Se algo não estiver neste arquivo, não invente:
> pergunte ou proponha uma adição a este documento primeiro.

---

## 1. Personalidade

- **Sóbrio, premium, confiante.** Um estúdio de uma pessoa só que entrega como agência.
- **Monocromático por padrão.** A cor é exceção e aparece apenas como *luz*.
- **Editorial.** Tipografia grande e fina; a serifa itálica dá a "voz" nas palavras de ênfase.
- **Calmo.** Muito espaço em branco (aqui, espaço preto), pouca coisa por tela.

Frase-guia: *"Uma sala escura com uma única luz azul acesa no lugar certo."*

---

## 2. Tokens

Implementar como variáveis CSS em `:root` **e** mapear no tema do Tailwind.
Nenhuma cor, fonte, raio ou espaçamento pode ser escrito fora destes tokens.

### 2.1 Cores

| Token              | Valor                     | Uso                                              |
| ------------------ | ------------------------- | ------------------------------------------------ |
| `--bg`             | `#0D0D0F`                 | Fundo da página                                  |
| `--surface`        | `#141417`                 | Cards, blocos elevados                           |
| `--surface-2`      | `#1A1A1E`                 | Hover de card, inputs, placeholder de imagem     |
| `--border`         | `#232327`                 | Bordas padrão (1px)                              |
| `--border-strong`  | `#2E2E33`                 | Bordas em hover / foco de card                   |
| `--text`           | `#F2F2F2`                 | Texto principal, títulos                         |
| `--text-2`         | `#A1A1A8`                 | Texto de apoio, parágrafos secundários           |
| `--text-3`         | `#7A7A82`                 | Metadados, legendas, labels pequenos             |
| `--accent`         | `#2F6BFF`                 | Cor da luz. Links em hover, foco, indicador "●"  |
| `--accent-glow`    | `rgba(47, 107, 255, 0.55)`| Núcleo do brilho radial                          |
| `--on-light`       | `#0D0D0F`                 | Texto sobre o botão branco                       |

**Proporção de uso:** ~90% preto/cinzas, ~9% branco/texto, **≤1% azul**.

### 2.2 Tipografia

| Token            | Valor                                   |
| ---------------- | --------------------------------------- |
| `--font-sans`    | `"Geist", system-ui, sans-serif`        |
| `--font-serif`   | `"Instrument Serif", Georgia, serif`    |

- **Geist**: pesos 300, 400 e 500 apenas.
- **Instrument Serif**: somente *itálico*, somente em palavras de ênfase dentro de títulos.
- Carregar via `next/font` (ou equivalente) com `display: swap`.

**Escala:**

| Nome      | Tamanho                          | Peso | Line-height | Tracking   |
| --------- | -------------------------------- | ---- | ----------- | ---------- |
| display   | `clamp(48px, 8vw, 104px)`        | 300  | 1.0         | `-0.04em`  |
| h2        | `clamp(36px, 5vw, 64px)`         | 300  | 1.05        | `-0.03em`  |
| h3        | `24px`                           | 400  | 1.2         | `-0.01em`  |
| body-lg   | `18px`                           | 400  | 1.6         | `0`        |
| body      | `16px`                           | 400  | 1.6         | `0`        |
| small     | `14px`                           | 400  | 1.5         | `0`        |
| caption   | `12px`                           | 400  | 1.4         | `0.01em`   |

**Regra da serifa:** no máximo **2 palavras em itálico por título**, e nunca em
parágrafos, botões ou navegação. A palavra em itálico usa o mesmo tamanho do
título e peso 400 (a serifa já é fina).

### 2.3 Espaçamento

Escala base 4px: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160`.

- Padding vertical de seção: `128px` desktop / `80px` mobile.
- Largura máxima do conteúdo: `1200px`, padding lateral `24px` (mobile) / `40px` (desktop).
- Gap padrão entre cards: `24px`.

### 2.4 Raio, borda, sombra

| Token          | Valor    | Uso                              |
| -------------- | -------- | -------------------------------- |
| `--radius-sm`  | `8px`    | Imagens dentro de cards, inputs  |
| `--radius-md`  | `16px`   | Cards                            |
| `--radius-pill`| `999px`  | Botões, pills, badges            |

- Bordas: sempre `1px solid var(--border)`.
- **Sombras: nenhuma.** Profundidade vem de borda + diferença de superfície + luz.

---

## 3. A luz (único efeito de cor permitido)

O brilho é um `radial-gradient` de `--accent-glow` para transparente, com
`filter: blur()` opcional. Ele **ilumina**, nunca preenche.

**Onde pode aparecer (e só aqui):**

1. **Hero**: atrás da foto, deslocado para cima/direita, ~500px de diâmetro.
2. **CTA final** (seção de contato): centralizado atrás do título, mais fraco (opacidade ~0.35).
3. **Hover de card de case**: brilho pequeno que acompanha o cursor dentro do card
   (opacidade ~0.15). Desligar em touch.

**Regras:**

- No máximo **uma luz visível por viewport**.
- Nunca em botão, texto, borda ou fundo de seção inteira.
- Nunca degradê linear. Sempre radial e suave.
- Respeitar `prefers-reduced-motion`: a luz do hover fica estática ou some.

---

## 4. Componentes

Todos em `components/ui/`, todos consumindo apenas tokens. Documentar cada um em `/styleguide`.

### Button
- **Primary**: fundo `--text`, texto `--on-light`, pill, `14px/500`, padding `12px 20px`, ícone de seta → à direita.
  Hover: seta desloca 4px para a direita. **Apenas um primary por seção.**
- **Secondary**: transparente, borda `--border`, texto `--text-2`. Hover: borda `--border-strong`, texto `--text`.

### Pill / Badge
- Pill, borda `--border`, fundo `--surface`, texto `caption` em `--text-2`, padding `6px 12px`.
- Variante "status": ponto "●" em `--accent` antes do texto (ex.: "disponível para projetos").

### SectionHeader
- Pill com o nome da seção (ex.: "serviços") + título h2 com 1–2 palavras em itálico + parágrafo `small` em `--text-2`, máx. 2 linhas.
- Layout desktop: coluna esquerda (5/12) com o header fixo (`sticky`) e conteúdo na direita (7/12), como na referência.

### CaseCard
- Fundo `--surface`, borda `--border`, raio `--radius-md`, padding `12px`.
- Imagem 16:10 com `--radius-sm`, botão "Ver projeto →" sobreposto no canto inferior direito (estilo primary, tamanho menor).
- Abaixo: título `h3`, função (ex.: "Fullstack") alinhada à direita em `--text-3`, descrição `small` em `--text-2`, tags de stack como pills.
- Badge opcional **"conceito"** para projetos que ainda não são de clientes reais.

### ServiceItem
- Linha com borda inferior `--border`: número ("01") em `--text-3`, nome em `h3`, descrição curta `small`.
- Hover: nome desliza 8px para a direita, número fica `--accent`.

### ProcessStep
- Número grande em serifa itálica (`h2`, `--text-3`), título `h3`, descrição `small`.

### Header
- Altura 64px, fundo `--bg` com `backdrop-filter: blur(12px)` e 80% de opacidade ao rolar.
- Esquerda: logotipo "MKDev". Centro: links `small` em `--text-2`. Direita: pill de status + botão primary "Iniciar projeto".

### Footer
- Nome **gigante** ocupando a largura: "Matheus" em serifa itálica + "Kristman" em Geist 500 (tamanho via `clamp`, ~18vw).
- Linha final: links, ícones sociais (outline), copyright em `caption`.

---

## 5. Layout das seções

| Seção        | Estrutura                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------- |
| Hero         | Grid 7/5. Esquerda: pill de status, display com itálico, subtítulo, 2 botões. Direita: foto recortada em círculo/arco + luz atrás. |
| Serviços     | SectionHeader à esquerda (sticky) + lista de ServiceItem à direita.                           |
| Cases        | SectionHeader à esquerda (sticky) + pilha vertical de CaseCard à direita.                     |
| Como trabalho| Título centralizado + 4 ProcessStep em grid (2×2 no tablet, 1 col no mobile).                 |
| Sobre        | Grid 5/7: foto (ou segunda foto) à esquerda, texto + stack em pills à direita.                |
| Contato      | Bloco centralizado com luz atrás, título com itálico, 2 botões (WhatsApp e e-mail).           |
| Footer       | Nome gigante + links.                                                                         |

---

## 6. Movimento

- Duração padrão `200ms`, easing `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- Entrada de seção: fade + translateY(16px), uma vez, ao entrar na viewport.
- Nada de parallax, nada de animação em loop, nada de cursor customizado.
- Tudo desligado com `prefers-reduced-motion: reduce`.

---

## 7. Responsividade

- Breakpoints: `640`, `768`, `1024`, `1280`.
- Mobile primeiro. Grids viram 1 coluna abaixo de `1024`; headers sticky deixam de ser sticky.
- Testar sempre em **390px** e **1440px**.

---

## 8. Acessibilidade

- Contraste mínimo 4.5:1 para texto. `--text-3` só para textos ≥ 12px que não são essenciais.
- Foco visível: `outline: 2px solid var(--accent); outline-offset: 3px`.
- Imagens com `alt` descritivo; a luz é decorativa (`aria-hidden`).
- HTML semântico: um `h1` por página, seções com `aria-labelledby`.

---

## 9. Proibido

- Degradê linear, gradiente roxo/rosa, mesh, glassmorphism.
- Sombras (`box-shadow`) de qualquer tipo, exceto o anel de foco.
- Mais de uma cor de destaque. O azul é a única.
- Emoji como ícone. Ícones: apenas outline (Lucide ou Tabler), 1.5px de traço.
- Fonte Inter, Poppins, Montserrat ou qualquer outra fora da seção 2.2.
- Hero centralizado com 3 cards de ícone embaixo.
- Contadores de vaidade ("500+ clientes", "1M+ horas") e logos de empresas onde não trabalhei.
- Depoimentos inventados. Seção de depoimentos só entra quando houver depoimentos reais.
- Blobs, formas 3D, ilustrações genéricas de "dev no notebook".
- Texto em CAIXA ALTA, exceto siglas.

---

## 10. Regras para o Claude Code

1. Ler este arquivo e o `CONTEUDO.md` antes de qualquer tarefa de UI.
2. Usar **apenas** tokens e componentes existentes. Se precisar de algo novo,
   criar como componente em `components/ui/` e adicionar ao `/styleguide`.
3. Nunca escrever cores hex, `px` soltos de fonte ou fontes fora dos tokens.
4. Antes de mostrar uma página, tirar screenshots (Playwright) em 390px e 1440px,
   comparar com este documento, listar até 5 problemas e corrigir.
5. Textos vêm do `CONTEUDO.md`. Não inventar copy; se faltar texto, usar `[TODO: ...]`.
