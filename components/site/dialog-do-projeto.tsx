"use client"

import { ArrowUpRight, XIcon } from "lucide-react"
import Image from "next/image"
import { Dialog as DialogPrimitive } from "radix-ui"
import { useState } from "react"

import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Projeto } from "@/content/projetos"
import { nomeDoServico } from "@/content/servicos"
import { cn } from "@/lib/utils"

/**
 * Dialog com os detalhes de um Projeto, aberto pelo elemento em `children`
 * (o botão do card). Não muda a URL. Ao fechar, o foco volta ao card.
 *
 * Acima de 768px, o dialog fica centralizado e a largura dele diminui em telas
 * baixas, para que a foto aberta (16:10) caiba e o dialog inteiro apareça sem
 * rolar. Na conta, 540px é o que não é foto na altura (cabeçalho, textos,
 * ficha e margens) e `--largura-sem-foto` é o que não é foto na largura: as
 * margens e, quando há, a coluna de miniaturas. Assim a foto aberta tem o
 * mesmo tamanho com ou sem miniaturas. Com menos de 720px de largura, o fundo
 * rola.
 *
 * Abaixo de 768px, ocupa a tela inteira, rola por dentro e o botão de fechar
 * fica fixo no topo.
 */
export function DialogDoProjeto({
  projeto,
  children,
}: {
  projeto: Projeto
  children: React.ReactNode
}) {
  const servico = nomeDoServico(projeto.servico)
  const larguraSemFoto = temMiniaturas(projeto.fotos) ? "228px" : "72px"

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogPortal>
        {/* O conteúdo fica dentro do fundo para que o fundo seja o que rola. */}
        <DialogOverlay className="overflow-y-auto bg-noir-fundo bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--feixe-brilho)_60%,transparent),transparent_60%)] duration-200 supports-backdrop-filter:backdrop-blur-none md:px-[clamp(16px,3vw,48px)] md:py-8">
          <DialogPrimitive.Content
            aria-describedby={undefined}
            onPointerDownOutside={ignorarBarraDeRolagem}
            style={{ "--largura-sem-foto": larguraSemFoto } as React.CSSProperties}
            className="relative mx-auto flex min-h-full w-full max-w-[1120px] flex-col gap-8 bg-noir-faixa p-5 text-luz shadow-[0_40px_120px_rgb(0_0_0/0.7)] duration-200 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-98 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-98 motion-reduce:animate-none md:max-w-[min(1120px,max(720px,calc((100dvh-540px)*1.6+var(--largura-sem-foto))))] md:min-h-0 md:rounded-2xl md:border md:border-linha-etapa md:p-[clamp(20px,3vw,36px)]"
          >
            {/*
             * Sem altura e antes do cabeçalho, o botão de fechar se sobrepõe
             * ao canto do cabeçalho. Abaixo de 768px, `sticky` o mantém fixo
             * no topo enquanto o conteúdo rola.
             */}
            <div className="sticky top-5 z-10 -mb-8 flex h-0 justify-end md:static">
              <DialogClose
                aria-label="Fechar"
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-noir-faixa/85 text-luz backdrop-blur-sm transition-colors hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
              >
                <XIcon aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </DialogClose>
            </div>

            <div className="flex flex-col gap-2.5 pr-17">
              <p className="text-[13px] leading-[normal] font-medium tracking-[0.14em] text-nevoa-escura uppercase">
                {servico} · {projeto.ano}
              </p>
              <DialogTitle className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-light tracking-[-0.03em]">
                {projeto.nome}
              </DialogTitle>
            </div>

            <Galeria fotos={projeto.fotos} />

            <div className="flex flex-wrap gap-x-14 gap-y-10 border-t border-grade pt-2">
              <div className="flex min-w-0 flex-[2_1_340px] flex-col gap-7 pt-6">
                <BlocoDeTexto titulo="Sobre o projeto" texto={projeto.sobre} />
                <BlocoDeTexto
                  titulo={
                    <>
                      Como foi{" "}
                      <em className="font-serif text-[22px] font-normal text-feixe-suave italic">
                        pensado
                      </em>
                    </>
                  }
                  texto={projeto.comoFoiPensado}
                />
              </div>

              <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-6 pt-6">
                <dl className="flex flex-col gap-4">
                  <ItemDaFicha rotulo="Cliente" valor={projeto.cliente} />
                  <ItemDaFicha rotulo="Serviço" valor={servico} />
                  <ItemDaFicha rotulo="Ano" valor={String(projeto.ano)} />
                </dl>

                {projeto.url && (
                  <a
                    href={projeto.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-luz px-7 text-base leading-[normal] font-medium text-noir shadow-[0_0_40px_var(--feixe-brilho)] transition-colors hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
                  >
                    Visitar projeto
                    <span className="sr-only">(abre em nova aba)</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.5}
                    />
                  </a>
                )}
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogOverlay>
      </DialogPortal>
    </Dialog>
  )
}

/**
 * O fundo é o que rola, então arrastar a barra de rolagem dele conta como
 * clique fora do dialog. Esse clique não deve fechá-lo.
 */
function ignorarBarraDeRolagem(
  evento: CustomEvent<{ originalEvent: PointerEvent }>
) {
  const alvo = evento.target
  if (
    alvo instanceof HTMLElement &&
    evento.detail.originalEvent.clientX >= alvo.clientWidth
  ) {
    evento.preventDefault()
  }
}

/** Com uma foto só, a galeria não mostra miniaturas. */
function temMiniaturas(fotos: Projeto["fotos"]) {
  return fotos.length > 1
}

/**
 * Miniaturas e a foto aberta. A primeira foto começa aberta e clicar numa
 * miniatura a abre. Com uma foto só, não há miniaturas. Como o conteúdo do
 * dialog sai da tela ao fechar, ele sempre reabre na primeira foto.
 */
function Galeria({ fotos }: { fotos: Projeto["fotos"] }) {
  const [indiceAberto, setIndiceAberto] = useState(0)
  const fotoAberta = fotos[indiceAberto]

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {temMiniaturas(fotos) && (
        <ul
          aria-label="Fotos do projeto"
          className="-m-1 flex gap-3 overflow-x-auto p-1 md:w-[148px] md:shrink-0 md:flex-col md:overflow-visible"
        >
          {fotos.map((foto, indice) => {
            const aberta = indice === indiceAberto

            return (
              <li key={indice} className="w-[120px] shrink-0 md:w-full">
                <button
                  type="button"
                  aria-pressed={aberta}
                  onClick={() => setIndiceAberto(indice)}
                  className={cn(
                    "block w-full cursor-pointer overflow-hidden rounded-md border bg-grafite transition-[border-color,box-shadow] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none",
                    aberta
                      ? "border-feixe shadow-[0_0_14px_var(--feixe-brilho)]"
                      : "border-border hover:border-nevoa-escura"
                  )}
                >
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    sizes="148px"
                    className="block aspect-16/10 h-auto w-full object-cover"
                  />
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <Image
        src={fotoAberta.src}
        alt={fotoAberta.alt}
        sizes="(max-width: 768px) 100vw, 900px"
        placeholder="blur"
        // Pelo `style`, e não por classe: o `next/image` lê o `objectFit` daqui
        // para ajustar o placeholder borrado ao mesmo enquadramento da imagem.
        style={{ objectFit: "contain" }}
        className="block aspect-16/10 h-auto w-full min-w-0 flex-1 rounded-[10px] border border-border bg-grafite"
      />
    </div>
  )
}

function BlocoDeTexto({
  titulo,
  texto,
}: {
  titulo: React.ReactNode
  texto: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xl leading-[normal] font-normal">{titulo}</h3>
      <p className="text-base leading-[1.7] font-normal text-pretty text-nevoa">
        {texto}
      </p>
    </div>
  )
}

function ItemDaFicha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-grade pb-4">
      <dt className="text-sm font-normal text-nevoa-escura">{rotulo}</dt>
      <dd className="text-right text-sm font-normal">{valor}</dd>
    </div>
  )
}
