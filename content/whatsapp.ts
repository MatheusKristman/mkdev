/**
 * Monta o link `wa.me` que abre a conversa com a mensagem já escrita.
 *
 * O número aceita qualquer formatação ("+55 (11) 91234-5678"): só os dígitos
 * vão para a URL. A mensagem é codificada inteira, inclusive "!", "'", "(", ")"
 * e "*", que o `encodeURIComponent` deixa passar e que alguns apps cortam do
 * link ao reconhecê-lo no texto.
 */
export function montarLinkWhatsApp(numero: string, mensagem: string): string {
  const digitos = numero.replace(/\D/g, "")
  return `https://wa.me/${digitos}?text=${codificar(mensagem)}`
}

function codificar(texto: string): string {
  return encodeURIComponent(texto).replace(
    /[!'()*]/g,
    (caractere) => `%${caractere.charCodeAt(0).toString(16).toUpperCase()}`
  )
}
