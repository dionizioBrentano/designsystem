/**
 * Papéis de cor do design system (item 6.14 de definicoes\6-frontends.md): nomes sem marca. O valor de cada papel vem
 * do arquivo de identidade visual de cada frontend; o design system não tem nenhuma cor fixa (item 6.5).
 */
export const PAPEIS_COR = [
  'fundo',
  'superficie',
  'texto',
  'texto-suave',
  'borda',
  'primaria',
  'sobre-primaria',
  'destaque',
  'acento',
  'erro',
] as const

export type PapelCor = (typeof PAPEIS_COR)[number]

/** Nome da propriedade CSS de um papel: --cor-<papel>. */
export function variavelCor(papel: PapelCor): string {
  return `--cor-${papel}`
}
