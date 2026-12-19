/**
 * Proteção de contatos contra robôs coletores: o destino (ex.: o link do WhatsApp) nunca vai por extenso para o HTML.
 * No build ele vira um código; só no clique o navegador o decodifica. Não é criptografia: barra quem lê o HTML atrás
 * de números e endereços, que são quase todos os coletores.
 */
const CHAVE = 'ds-contato'

function mascara(indice: number): number {
  return (CHAVE.charCodeAt(indice % CHAVE.length) + indice * 31) % 256
}

export function codificarContato(destino: string): string {
  return Array.from(new TextEncoder().encode(destino), (byte, indice) => (byte ^ mascara(indice)).toString(16).padStart(2, '0'))
    .reverse()
    .join('')
}

export function decodificarContato(codigo: string): string {
  const pares = codigo.match(/../g) ?? []
  const bytes = pares.reverse().map((par, indice) => Number.parseInt(par, 16) ^ mascara(indice))

  return new TextDecoder().decode(new Uint8Array(bytes))
}
