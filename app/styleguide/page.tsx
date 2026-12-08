import type { Metadata } from "next"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Styleguide — MKDev",
  robots: { index: false, follow: false },
}

function Example({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border py-8">
      <div className="flex flex-col gap-1">
        <h3 className="text-h3">{title}</h3>
        <p className="text-small text-text-2">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  )
}

export default function StyleguidePage() {
  return (
    <main className="container-page section-y">
      <h1 className="text-h2">
        <span className="emphasis">Styleguide</span>
      </h1>
      <p className="mt-4 text-small text-text-2">
        Componentes de components/ui, conforme DESIGN.md §4.
      </p>

      <section aria-labelledby="button" className="mt-16">
        <h2 id="button" className="text-caption text-text-3">
          Button
        </h2>

        <Example
          title="Primary"
          description="Fundo claro, pill, seta que desliza 4px no hover. Apenas um por seção."
        >
          <Button>Iniciar projeto</Button>
          <Button size="sm">Ver projeto</Button>
          <Button disabled>Em breve</Button>
        </Example>

        <Example
          title="Secondary"
          description="Transparente com borda; no hover a borda e o texto clareiam."
        >
          <Button variant="secondary">Ver projetos</Button>
          <Button variant="secondary" size="sm">
            Enviar e-mail
          </Button>
          <Button variant="secondary" arrow>
            Com seta
          </Button>
        </Example>

        <Example
          title="Como link"
          description="asChild renderiza o elemento filho (ex.: <a>) com o estilo do botão."
        >
          <Button asChild>
            <a href="#button">Iniciar projeto</a>
          </Button>
          <Button variant="secondary" asChild>
            <a href="#button">Ver projetos</a>
          </Button>
        </Example>
      </section>
    </main>
  )
}
