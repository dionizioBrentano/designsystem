import { formatarCentavos } from './formatos.ts'

/** Valor em reais a partir dos centavos da API; total fica em destaque. */
export function Valor({ centavos, total = false }: { centavos: number; total?: boolean }) {
  return <span className={total ? 'ds-valor ds-valor--total' : 'ds-valor'}>{formatarCentavos(centavos)}</span>
}
