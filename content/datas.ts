const meses = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
] as const

/**
 * Escreve por extenso uma data no formato AAAA-MM-DD ("2026-12-08" vira
 * "8 de dezembro de 2026"). Não usa `Date`, para não depender do fuso horário.
 * Lança erro com data fora do formato, para quebrar o build em vez de publicar
 * uma data sem sentido.
 */
export function formatarData(data: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data)
  const nomeDoMes = partes && meses[Number(partes[2]) - 1]

  if (!partes || !nomeDoMes) {
    throw new Error(`Data inválida: "${data}". Use o formato AAAA-MM-DD.`)
  }

  return `${Number(partes[3])} de ${nomeDoMes} de ${partes[1]}`
}
