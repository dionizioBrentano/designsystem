import type { SelectHTMLAttributes } from 'react'
import { atributosCampo } from './atributos.ts'
import { Moldura } from './Campo.tsx'

export interface ItemSelecao {
  valor: string
  rotulo: string
}

type PropsSelecao = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
  id: string
  rotulo: string
  itens: ItemSelecao[]
  instrucao?: string
  dica?: string
  erro?: string
}

/** Lista de escolha com rótulo, dica e erro; a instrução é a primeira linha, sem valor. */
export function Selecao({ id, rotulo, itens, instrucao, dica, erro, className, ...resto }: PropsSelecao) {
  const { idDica, idErro, atributos } = atributosCampo(id, dica, erro)

  return (
    <Moldura id={id} rotulo={rotulo} dica={dica} erro={erro} idDica={idDica} idErro={idErro}>
      <select {...resto} {...atributos} id={id} className={['ds-campo__controle', className ?? ''].join(' ').trim()}>
        {instrucao ? <option value="">{instrucao}</option> : null}
        {itens.map((item) => (
          <option key={item.valor} value={item.valor}>
            {item.rotulo}
          </option>
        ))}
      </select>
    </Moldura>
  )
}
