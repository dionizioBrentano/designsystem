/**
 * Formatos dos componentes, separados do JSX para serem testados pelo Node. Dinheiro chega da API em centavos
 * (número inteiro), como no projeto da contratação.
 */
const REAIS = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatarCentavos(centavos: number): string {
  if (!Number.isInteger(centavos)) {
    throw new RangeError('O valor em centavos precisa ser um número inteiro.')
  }

  return REAIS.format(centavos / 100)
}

export const MAXIMO_ESTRELAS = 5

export function rotuloEstrelas(estrelas: number): string {
  if (!Number.isInteger(estrelas) || estrelas < 0 || estrelas > MAXIMO_ESTRELAS) {
    throw new RangeError(`As estrelas vão de 0 a ${MAXIMO_ESTRELAS}, em números inteiros.`)
  }

  return `${estrelas} de ${MAXIMO_ESTRELAS} estrelas`
}

export type TipoAviso = 'informacao' | 'sucesso' | 'atencao' | 'erro'

/** O erro é lido na hora pelo leitor de tela (alert); os demais esperam a leitura em andamento (status). */
export function papelAviso(tipo: TipoAviso): 'alert' | 'status' {
  return tipo === 'erro' ? 'alert' : 'status'
}
