import { createCn } from "cn/config"

/**
 * `cn` com a escala tipográfica e cores do DESIGN.md registradas,
 * para que `text-h2` (tamanho) e `text-text-2` (cor) não se anulem no merge.
 */
export const cn = createCn({
  extend: {
    theme: {
      color: [
        "bg",
        "surface",
        "surface-2",
        "border",
        "border-strong",
        "text",
        "text-2",
        "text-3",
        "accent",
        "accent-glow",
        "on-light",
      ],
      radius: ["sm", "md", "pill"],
      text: ["display", "h2", "h3", "body-lg", "body", "small", "caption"],
    },
  },
})
