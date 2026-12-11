import { PAPEIS_COR, variavelCor } from '../tokens/papeis.ts'
import type { IdentidadeVisual } from './tipos.ts'

/**
 * Gerador de tokens: as variáveis CSS dos papéis de cor e das fontes de um frontend. O frontend chama no build, com a
 * identidade já conferida por validarIdentidadeVisual, e escreve o resultado num <style> do layout.
 */
export function gerarCssIdentidade(identidade: IdentidadeVisual): string {
  const linhas = [
    ...PAPEIS_COR.map((papel) => `  ${variavelCor(papel)}: ${identidade.cores[papel]};`),
    `  --fonte-texto: ${identidade.fontes.texto};`,
    `  --fonte-titulo: ${identidade.fontes.titulo};`,
  ]

  return `:root {\n${linhas.join('\n')}\n}\n`
}
