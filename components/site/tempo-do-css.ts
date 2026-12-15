/**
 * Converte um `<time>` computado (`0.97s` ou `970ms`) em milissegundos. Sem
 * `@property` no navegador, o valor de uma variável calculada vem como o
 * texto do `calc(...)`: aí devolve 0.
 */
export function msDoTempoDoCss(tempo: string) {
  const [, numero, unidade] = tempo.trim().match(/^(-?[\d.]+)(ms|s)$/) ?? []
  if (numero === undefined) return 0
  return Number(numero) * (unidade === "s" ? 1000 : 1)
}
