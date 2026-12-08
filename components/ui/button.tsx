import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowRight } from "lucide-react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Button — DESIGN.md §4
 *
 * - primary: fundo `--text`, texto `--on-light`, seta → que desliza 4px no hover.
 *   Apenas um primary por seção.
 * - secondary: transparente, borda `--border`, texto `--text-2`.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-pill border font-medium whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "border-text bg-text text-on-light",
        secondary:
          "border-border bg-transparent text-text-2 hover:border-border-strong hover:text-text",
      },
      size: {
        default: "px-5 py-3 text-small",
        /** Versão menor, usada sobre a imagem do CaseCard. */
        sm: "px-4 py-2 text-small",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Seta → à direita. Padrão: ligada no primary, desligada no secondary. */
    arrow?: boolean
  }

function Button({
  className,
  variant = "primary",
  size = "default",
  asChild = false,
  arrow = variant === "primary",
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {arrow && (
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="transition-transform ease-brand group-hover/button:translate-x-1"
        />
      )}
    </Comp>
  )
}

export { Button, buttonVariants, type ButtonProps }
