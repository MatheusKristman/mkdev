/**
 * Cabeçalho padrão das seções da página inicial: rótulo numerado ("01 — Serviços"),
 * título com a palavra de ênfase e, opcionalmente, um texto de apoio à direita.
 */
export function CabecalhoDaSecao({
  id,
  rotulo,
  titulo,
  enfase,
  apoio,
}: {
  /** Id do `<h2>`, para a seção usar em `aria-labelledby`. */
  id: string
  rotulo: string
  titulo: string
  /** Palavra de ênfase, em serifa itálica, depois do título. */
  enfase: string
  /** Texto de apoio, à direita do título. */
  apoio?: string
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex flex-col gap-4">
        <p className="text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase">
          {rotulo}
        </p>
        <h2
          id={id}
          className="text-[clamp(36px,4.4vw,60px)] leading-[1.05] font-light tracking-[-0.03em]"
        >
          {titulo}{" "}
          <em className="font-serif font-normal text-feixe-suave italic">
            {enfase}
          </em>
        </h2>
      </div>

      {apoio && (
        <p className="max-w-[400px] text-base leading-[1.6] font-normal text-nevoa">
          {apoio}
        </p>
      )}
    </div>
  )
}
