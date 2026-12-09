"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useSyncExternalStore } from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

/**
 * O site só tem o tema noir, então o Toaster fica sempre no tema escuro (sem
 * `next-themes`). Os toasts aparecem embaixo à direita e, abaixo de 768px,
 * embaixo ao centro.
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const mobile = useSyncExternalStore(assinarLargura, ehMobile, noServidor)

  return (
    <Sonner
      theme="dark"
      position={mobile ? "bottom-center" : "bottom-right"}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: (
          <Loader2Icon className="size-4 animate-spin motion-reduce:animate-none" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  )
}

const consultaMobile = "(max-width: 767px)"

function assinarLargura(aoMudar: () => void) {
  const consulta = window.matchMedia(consultaMobile)
  consulta.addEventListener("change", aoMudar)
  return () => consulta.removeEventListener("change", aoMudar)
}

function ehMobile() {
  return window.matchMedia(consultaMobile).matches
}

function noServidor() {
  return false
}

export { Toaster }
