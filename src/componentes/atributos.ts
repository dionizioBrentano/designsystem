/**
 * Regras de classe e de acessibilidade dos componentes, separadas do JSX para serem testadas pelo Node.
 */
export type VarianteBotao = 'primaria' | 'secundaria' | 'destaque' | 'acento'

export interface OpcoesBotao {
  variante?: VarianteBotao
  larguraTotal?: boolean
  classe?: string
}

/** Classes do botão; servem também para um link com aparência de botão (ex.: o Link do Next). */
export function classesBotao({ variante = 'primaria', larguraTotal = false, classe }: OpcoesBotao): string {
  return ['ds-botao', `ds-botao--${variante}`, larguraTotal ? 'ds-botao--largura-total' : '', classe ?? '']
    .filter((parte) => parte !== '')
    .join(' ')
}

/** Ligação do campo com a dica e o erro, para o leitor de tela ler os dois junto com o rótulo. */
export function atributosCampo(id: string, dica: string | undefined, erro: string | undefined) {
  const idDica = `${id}-dica`
  const idErro = `${id}-erro`
  const descricoes = [dica ? idDica : '', erro ? idErro : ''].filter((parte) => parte !== '')

  return {
    idDica,
    idErro,
    atributos: {
      'aria-invalid': erro ? true : undefined,
      'aria-describedby': descricoes.length > 0 ? descricoes.join(' ') : undefined,
    },
  }
}
