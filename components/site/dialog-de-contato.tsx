"use client"

import { ArrowRight, CircleAlert, Loader2, XIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import {
  startTransition,
  useActionState,
  useEffect,
  useState,
} from "react"
import { useForm, type FieldErrors, type Resolver } from "react-hook-form"
import { toast } from "sonner"

import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ignorarToasts } from "@/components/ui/sonner"
import { Textarea } from "@/components/ui/textarea"
import {
  limites,
  opcoesDeServico,
  validarMensagem,
  type CampoDoFormulario,
  type CamposDoFormulario,
  type ErrosDaMensagem,
} from "@/content/mensagem"
import { cn } from "@/lib/utils"

import { ignorarBarraDeRolagem } from "./dialog-do-projeto"
import { enviarMensagem, type EstadoDoEnvio } from "./enviar-mensagem"
import { estiloDoCtaPrincipal } from "./estilo-do-cta"
import { linkDeContato } from "./navegacao"

const estadoInicial: EstadoDoEnvio = { tipo: "inicial" }

/** Um só toast de falha: tentar de novo e falhar substitui o anterior. */
const idDoToastDeFalha = "contato-falha-no-envio"

/**
 * Avisa que o envio falhou e oferece o WhatsApp, com a mensagem pronta, numa
 * nova aba. O modal continua aberto com tudo preenchido para tentar de novo.
 * O toast fica mais tempo na tela que o padrão, porque traz uma ação.
 */
function avisarFalhaNoEnvio() {
  toast.error("Não consegui enviar sua mensagem agora.", {
    id: idDoToastDeFalha,
    duration: 10_000,
    action: {
      label: "Falar no WhatsApp",
      onClick: () =>
        window.open(linkDeContato.href, "_blank", "noopener,noreferrer"),
    },
  })
}

const idDoCampo = (campo: CampoDoFormulario) => `contato-${campo}`
const idDoErro = (campo: CampoDoFormulario) => `contato-${campo}-erro`

/**
 * Modal com o formulário de contato, aberto pelo elemento em `children` (o
 * botão "Enviar um e-mail"). Ao fechar, o foco volta a esse botão.
 *
 * O envio fica fora do conteúdo do modal: fechar o modal no meio do envio não
 * o cancela, e o toast do resultado aparece mesmo assim. No sucesso, o modal
 * fecha; como o conteúdo sai da tela ao fechar, o formulário reabre limpo. Na
 * falha no envio, o modal continua aberto com os valores preenchidos, e o
 * toast de erro oferece o WhatsApp.
 *
 * Abaixo de 768px, ocupa a tela inteira, rola por dentro e o botão de fechar
 * fica fixo no topo, como o dialog do Projeto.
 */
export function DialogDeContato({ children }: { children: React.ReactNode }) {
  const [aberto, setAberto] = useState(false)
  // O estado da action vive enquanto a página vive. Ao abrir o modal, o
  // estado do momento é descartado: erros de antes, inclusive os de uma
  // resposta que chegou com o modal fechado, não voltam.
  const [descartado, setDescartado] = useState<EstadoDoEnvio | null>(null)
  const [estado, acao, enviando] = useActionState(
    async (anterior: EstadoDoEnvio, formData: FormData) => {
      const resposta = await enviarMensagem(anterior, formData)
      if (resposta.tipo === "enviado") {
        setAberto(false)
        toast.dismiss(idDoToastDeFalha)
        toast.success("Mensagem enviada! Vou responder no seu e-mail.")
      } else if (resposta.tipo === "falha-no-envio") {
        avisarFalhaNoEnvio()
      }
      return resposta
    },
    estadoInicial
  )

  const errosDoServidor =
    estado.tipo === "erros-de-validacao" && estado !== descartado
      ? estado.erros
      : undefined
  const falhouNoEnvio =
    estado.tipo === "falha-no-envio" && estado !== descartado

  function enviarAoServidor(formData: FormData) {
    startTransition(() => acao(formData))
  }

  function mudarAberto(abrir: boolean) {
    if (abrir) setDescartado(estado)
    setAberto(abrir)
  }


  return (
    <Dialog open={aberto} onOpenChange={mudarAberto}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogPortal>
        {/* O conteúdo fica dentro do fundo para que o fundo seja o que rola. */}
        <DialogOverlay className="overflow-y-auto bg-noir-fundo bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_srgb,var(--feixe-brilho)_60%,transparent),transparent_60%)] duration-200 supports-backdrop-filter:backdrop-blur-none md:px-[clamp(16px,3vw,48px)] md:py-12">
          <DialogPrimitive.Content
            onPointerDownOutside={ignorarBarraDeRolagem}
            onInteractOutside={ignorarToasts}
            className="relative mx-auto flex min-h-full w-full max-w-[680px] flex-col gap-7 bg-noir-faixa p-5 text-luz shadow-[0_40px_120px_rgb(0_0_0/0.7)] duration-200 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-98 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-98 motion-reduce:animate-none md:min-h-0 md:rounded-2xl md:border md:border-linha-etapa md:p-[clamp(24px,3vw,40px)]">
            {/*
             * Sem altura e antes do cabeçalho, o botão de fechar se sobrepõe
             * ao canto do cabeçalho. Abaixo de 768px, `sticky` o mantém fixo
             * no topo enquanto o conteúdo rola.
             */}
            <div className="sticky top-5 z-10 -mb-7 flex h-0 justify-end md:static">
              <DialogClose
                aria-label="Fechar"
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-noir-faixa/85 text-luz backdrop-blur-sm transition-colors hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
              >
                <XIcon aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </DialogClose>
            </div>

            <div className="flex flex-col gap-2.5 pr-17">
              <DialogTitle className="text-[clamp(32px,3.6vw,44px)] leading-[1.1] font-light tracking-[-0.03em]">
                Vamos{" "}
                <em className="font-serif font-normal text-feixe-suave italic">
                  conversar.
                </em>
              </DialogTitle>
              <DialogDescription className="text-base leading-[1.6] font-normal text-nevoa">
                Conte um pouco sobre o seu projeto. Eu respondo no e-mail que
                você informar.
              </DialogDescription>
            </div>

            <Formulario
              enviarAoServidor={enviarAoServidor}
              enviando={enviando}
              errosDoServidor={errosDoServidor}
              falhouNoEnvio={falhouNoEnvio}
            />
          </DialogPrimitive.Content>
        </DialogOverlay>
      </DialogPortal>
    </Dialog>
  )
}

/**
 * Os campos do formulário no react-hook-form: todos presentes, e o
 * consentimento como a caixa marcada ou não.
 */
type ValoresDoFormulario = Required<
  Omit<CamposDoFormulario, "consentimento">
> & { consentimento: boolean }

const valoresIniciais: ValoresDoFormulario = {
  nome: "",
  email: "",
  whatsapp: "",
  servico: "",
  sobre: "",
  consentimento: false,
  site: "",
}

/**
 * Valida no navegador com as mesmas regras e textos do servidor
 * (`validarMensagem`), para que os dois nunca discordem.
 */
const resolverDaMensagem: Resolver<ValoresDoFormulario> = (valores) => {
  const resultado = validarMensagem(paraCampos(valores))
  // O robô segue para o servidor como se estivesse tudo certo, e o servidor
  // finge o envio: nada aqui denuncia que o honeypot foi notado.
  if (resultado.tipo === "valida" || resultado.tipo === "robo") {
    return { values: valores, errors: {} }
  }
  return { values: {}, errors: paraErrosDoFormulario(resultado.erros) }
}

function paraErrosDoFormulario(
  erros: ErrosDaMensagem
): FieldErrors<ValoresDoFormulario> {
  const errosDoFormulario: FieldErrors<ValoresDoFormulario> = {}
  for (const [campo, mensagem] of Object.entries(erros)) {
    errosDoFormulario[campo as CampoDoFormulario] = {
      type: "validate",
      message: mensagem,
    }
  }
  return errosDoFormulario
}

/**
 * Os valores como um `<form>` os enviaria: a caixa marcada vira "on" e a
 * desmarcada fica de fora.
 */
function paraCampos(valores: ValoresDoFormulario): CamposDoFormulario {
  return {
    ...valores,
    consentimento: valores.consentimento ? "on" : undefined,
  }
}

function paraFormData(valores: ValoresDoFormulario): FormData {
  const formData = new FormData()
  for (const [campo, valor] of Object.entries(paraCampos(valores))) {
    if (valor !== undefined) formData.set(campo, valor)
  }
  return formData
}

const estiloDoCampo =
  "box-border min-h-12 w-full rounded-[10px] border border-input bg-noir px-4 py-3 text-[15px] font-normal text-luz transition-[border-color,box-shadow] placeholder:text-nevoa-escura focus-visible:border-feixe focus-visible:ring-3 focus-visible:ring-ring/22 focus-visible:outline-none aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/30 motion-reduce:transition-none"

/**
 * O `estiloDoCampo` no `Input` e no `Textarea` do shadcn. O resto desfaz o
 * que ele não sobrescreve sozinho: a altura fixa, o fundo e a fonte do tema
 * escuro, o anel permanente nos campos inválidos e o crescimento automático do
 * `Textarea`. Assim eles ficam iguais ao `select` nativo.
 */
const estiloDoCampoDeTexto = cn(
  estiloDoCampo,
  "h-auto field-sizing-fixed md:text-[15px] dark:bg-noir aria-invalid:ring-0 aria-invalid:focus-visible:ring-3 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/30"
)

/**
 * `block` desfaz o `flex` do `FieldLabel`, que separaria o texto do rótulo, e
 * `select-auto` deixa o texto selecionável, como no resto do site.
 */
const estiloDoRotulo =
  "block text-[13px] leading-normal font-medium text-nevoa-clara select-auto"

const estiloDoErro =
  "flex items-start gap-1.5 text-[13px] leading-normal font-normal text-destructive"

/**
 * O formulário, validado pelo react-hook-form com `noValidate`: os erros
 * aparecem embaixo de cada campo, com o visual do site, e não nos balões do
 * navegador. O foco vai para o primeiro campo com erro e nada é apagado. Os
 * erros só são conferidos de novo a cada digitação depois do primeiro envio.
 *
 * O servidor valida de novo; se ele recusar algo (porque a validação daqui foi
 * contornada), os erros dele aparecem do mesmo jeito.
 *
 * O campo "site" é o honeypot: fica fora da tela, do Tab, dos leitores de tela
 * e do autocomplete, então só um robô o preenche (veja `validarMensagem`).
 *
 * Depois de uma falha no envio, uma linha embaixo do botão repete a saída pelo
 * WhatsApp do toast. Ela é alcançável pelo teclado, e o toast não: o modal
 * prende o foco.
 */
function Formulario({
  enviarAoServidor,
  enviando,
  errosDoServidor,
  falhouNoEnvio,
}: {
  enviarAoServidor: (formData: FormData) => void
  enviando: boolean
  errosDoServidor: ErrosDaMensagem | undefined
  falhouNoEnvio: boolean
}) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ValoresDoFormulario>({
    defaultValues: valoresIniciais,
    resolver: resolverDaMensagem,
  })

  useEffect(() => {
    if (!errosDoServidor) return
    // `validarMensagem` monta os erros na ordem da tela: o primeiro recebe o foco.
    Object.entries(errosDoServidor).forEach(([campo, mensagem], indice) => {
      setError(
        campo as CampoDoFormulario,
        { type: "server", message: mensagem },
        { shouldFocus: indice === 0 }
      )
    })
  }, [errosDoServidor, setError])

  const aoEnviar = handleSubmit((valores) =>
    enviarAoServidor(paraFormData(valores))
  )

  const erro = (campo: CampoDoFormulario) => errors[campo]?.message

  /** `id`, registro no formulário e os atributos de erro de um campo. */
  const propsDoCampo = (campo: CampoDoFormulario) => ({
    id: idDoCampo(campo),
    ...register(campo),
    "aria-invalid": erro(campo) ? true : undefined,
    "aria-describedby": erro(campo) ? idDoErro(campo) : undefined,
  })

  return (
    <form
      onSubmit={aoEnviar}
      noValidate
      className="flex flex-col gap-5"
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
        <Campo campo="nome" erro={erro("nome")} rotulo="Nome">
          <Input
            {...propsDoCampo("nome")}
            type="text"
            required
            maxLength={limites.nome.maximo}
            autoComplete="name"
            placeholder="Como posso te chamar?"
            className={estiloDoCampoDeTexto}
          />
        </Campo>
        <Campo campo="email" erro={erro("email")} rotulo="E-mail">
          <Input
            {...propsDoCampo("email")}
            type="email"
            required
            maxLength={limites.email.maximo}
            autoComplete="email"
            inputMode="email"
            placeholder="voce@empresa.com.br"
            className={estiloDoCampoDeTexto}
          />
        </Campo>
        <Campo
          campo="whatsapp"
          erro={erro("whatsapp")}
          rotulo={
            <>
              WhatsApp{" "}
              <span className="font-normal text-nevoa-escura">(opcional)</span>
            </>
          }
        >
          <Input
            {...propsDoCampo("whatsapp")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(00) 00000-0000"
            className={estiloDoCampoDeTexto}
          />
        </Campo>
        <Campo
          campo="servico"
          erro={erro("servico")}
          rotulo="Qual serviço você procura?"
        >
          {/* Começa no placeholder, que não pode ser enviado: o `value` vazio
              não passa na validação. */}
          <select
            {...propsDoCampo("servico")}
            required
            className={cn(estiloDoCampo, "cursor-pointer")}
          >
            <option value="" disabled>
              Escolha uma opção
            </option>
            {opcoesDeServico.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.nome}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <Campo campo="sobre" erro={erro("sobre")} rotulo="Sobre o projeto">
        <Textarea
          {...propsDoCampo("sobre")}
          required
          maxLength={limites.sobre.maximo}
          rows={5}
          placeholder="O que você precisa? Se tiver, conte também o prazo e o orçamento que imagina."
          className={cn(
            estiloDoCampoDeTexto,
            "min-h-[140px] resize-y leading-[1.6]"
          )}
        />
      </Campo>

      {/* Fora da tela em vez de `sr-only`, que serve para expor conteúdo a
          leitores de tela: aqui o campo some para todos. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] size-px overflow-hidden"
      >
        <label htmlFor={idDoCampo("site")}>Site da empresa</label>
        <input
          {...register("site")}
          id={idDoCampo("site")}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Field
        orientation="horizontal"
        data-invalid={erro("consentimento") ? true : undefined}
        className="items-start gap-3"
      >
        <input
          {...propsDoCampo("consentimento")}
          type="checkbox"
          required
          className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-feixe"
        />
        <FieldContent className="gap-2">
          <FieldLabel
            htmlFor={idDoCampo("consentimento")}
            className="block cursor-pointer text-sm leading-normal font-normal text-nevoa select-auto"
          >
            Concordo com o uso dos meus dados para receber o retorno, conforme a{" "}
            <a
              href="/privacidade"
              target="_blank"
              rel="noopener"
              className="text-luz underline underline-offset-3 hover:text-white"
            >
              Política de privacidade
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            .
          </FieldLabel>
          <ErroDoCampo campo="consentimento" erro={erro("consentimento")} />
        </FieldContent>
      </Field>

      <div className="flex flex-col items-start gap-3 pt-1">
        <button
          type="submit"
          disabled={enviando || isSubmitting}
          className={cn(
            estiloDoCtaPrincipal,
            "cursor-pointer disabled:cursor-wait disabled:opacity-80"
          )}
        >
          {enviando ? (
            <>
              Enviando…
              <Loader2
                aria-hidden="true"
                className="size-4 animate-spin motion-reduce:animate-none"
                strokeWidth={1.5}
              />
            </>
          ) : (
            <>
              Enviar mensagem
              <ArrowRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.5}
              />
            </>
          )}
        </button>
        {falhouNoEnvio && !enviando && (
          // Sem `role="alert"`: o toast já anuncia a falha ao leitor de tela.
          <p className={estiloDoErro}>
            <CircleAlert
              aria-hidden="true"
              className="mt-[3px] size-3.5 shrink-0"
              strokeWidth={1.75}
            />
            <span>
              Não consegui enviar. Tente de novo ou{" "}
              <a
                href={linkDeContato.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-luz underline underline-offset-3 hover:text-white"
              >
                fale comigo no WhatsApp
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  )
}

function Campo({
  campo,
  rotulo,
  erro,
  children,
}: {
  campo: CampoDoFormulario
  rotulo: React.ReactNode
  erro: string | undefined
  children: React.ReactNode
}) {
  return (
    <Field data-invalid={erro ? true : undefined}>
      <FieldLabel htmlFor={idDoCampo(campo)} className={estiloDoRotulo}>
        {rotulo}
      </FieldLabel>
      {children}
      <ErroDoCampo campo={campo} erro={erro} />
    </Field>
  )
}

function ErroDoCampo({
  campo,
  erro,
}: {
  campo: CampoDoFormulario
  erro: string | undefined
}) {
  if (!erro) return null
  return (
    // Sem o `role="alert"` do `FieldError`: com vários erros de uma vez, ou a
    // cada tecla na revalidação, os alertas se atropelariam no leitor de tela.
    // O foco vai para o primeiro campo com erro, que lê o erro pelo
    // `aria-describedby`.
    <FieldError
      id={idDoErro(campo)}
      role={undefined}
      className={estiloDoErro}
    >
      <CircleAlert
        aria-hidden="true"
        className="mt-[3px] size-3.5 shrink-0"
        strokeWidth={1.75}
      />
      {erro}
    </FieldError>
  )
}
