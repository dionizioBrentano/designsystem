export interface LinhaComparativo {
  criterio: string
  /** Um valor por coluna, na mesma ordem das colunas. */
  valores: string[]
}

interface PropsComparativo {
  legenda: string
  colunas: string[]
  linhas: LinhaComparativo[]
}

/**
 * Comparação de duas ou mais opções por critério. No celular, cada critério vira um bloco com as opções uma embaixo
 * da outra; a partir de 768px, tabela.
 */
export function Comparativo({ legenda, colunas, linhas }: PropsComparativo) {
  return (
    <table className="ds-comparativo">
      <caption className="ds-comparativo__legenda">{legenda}</caption>
      <thead>
        <tr>
          <th scope="col">Critério</th>
          {colunas.map((coluna) => (
            <th key={coluna} scope="col">
              {coluna}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {linhas.map((linha) => (
          <tr key={linha.criterio}>
            <th scope="row">{linha.criterio}</th>
            {linha.valores.map((valor, indice) => (
              <td key={colunas[indice]} data-coluna={colunas[indice]}>
                {valor}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
