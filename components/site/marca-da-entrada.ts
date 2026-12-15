/**
 * Marca no `<html>` que liga o estado escondido das peças (ver `globals.css`):
 * - `ativa`: as peças sem estado ficam escondidas, esperando entrar na tela;
 * - `rolada`: a página abriu já rolada; nada fica escondido até o observer
 *   separar o que já está à vista (pronto) do que ainda vai entrar;
 * - `desligada`: o JS não assumiu a tempo; tudo fica visível nesta abertura.
 * Sem a marca (sem JS, movimento reduzido, outras páginas), nada se esconde.
 */
export const atributoDaEntrada = "data-entrada"

export type MarcaDaEntrada = "ativa" | "rolada" | "desligada"

/** Atributo que marca uma peça. As seções o espalham com `{...peca}`. */
export const atributoDaPeca = "data-peca"
export const peca = { [atributoDaPeca]: "" } as const

/** Estado de uma peça, aplicado pelo componente client. */
export const atributoDoEstado = "data-peca-estado"

/** `pronta`: apareceu sem animar. `entrando`: anima a entrada. */
export type EstadoDaPeca = "pronta" | "entrando"

/**
 * Tempo máximo que o conteúdo fica escondido esperando o JS. Se o componente
 * client não assumir até lá (JS falhou ou demorou demais), tudo aparece.
 */
const esperaPeloJsEmMs = 5000

/**
 * Nome da propriedade global com o timer do script, para o componente client
 * cancelá-lo.
 */
export const chaveDoTimerDaEntrada = "__esperaDaEntrada"

/**
 * Roda no `<head>`, antes da primeira pintura, e só faz algo na página
 * inicial. Na abertura normal no topo, esconde as peças já de saída. Se a
 * página abre com âncora ou por recarga/histórico (que restauram a rolagem),
 * só avisa que abriu rolada, sem esconder nada.
 */
export const scriptDaEntrada = `(function(){try{
if(location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var h=document.documentElement,n=performance.getEntriesByType("navigation")[0];
if(location.hash||(n&&n.type!=="navigate")){h.setAttribute("${atributoDaEntrada}","rolada");return}
h.setAttribute("${atributoDaEntrada}","ativa");
window.${chaveDoTimerDaEntrada}=setTimeout(function(){h.setAttribute("${atributoDaEntrada}","desligada")},${esperaPeloJsEmMs});
}catch(e){}})()`
