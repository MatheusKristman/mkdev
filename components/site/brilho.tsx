import { cn } from "@/lib/utils"

/**
 * Brilho radial do Feixe, centralizado na horizontal e oculto para leitores de
 * tela. Posição e tamanho vêm por `className`; o gradiente termina em 72% (ou
 * no valor de `--fim`).
 */
export function Brilho({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 -translate-x-1/2 bg-[radial-gradient(closest-side,var(--feixe-brilho),transparent_var(--fim,72%))]",
        className
      )}
    />
  )
}
