/**
 * Escalas curtas de espaço, raio, sombra e texto (item 6.14 de definicoes\6-frontends.md) e as viradas de tela
 * (PROJETO.md do enfaci.com.br, item 2.2: estilo base do celular, telas maiores só com min-width). Os valores ficam em
 * src/css/escalas.css; aqui ficam os nomes, para os componentes e o gerador não escreverem valores soltos.
 */
export const ESCALAS = {
  espaco: [1, 2, 3, 4, 5, 6],
  raio: [1, 2, 3],
  sombra: [1, 2],
  texto: [1, 2, 3, 4],
} as const

export type Escala = keyof typeof ESCALAS

/** Viradas de tela em px, sempre usadas com min-width. */
export const VIRADAS = { tablet: 768, desktop: 992, largo: 1200 } as const

/** Nome da propriedade CSS de um passo de escala: --<escala>-<passo>. */
export function variavelEscala<E extends Escala>(escala: E, passo: (typeof ESCALAS)[E][number]): string {
  return `--${escala}-${passo}`
}
