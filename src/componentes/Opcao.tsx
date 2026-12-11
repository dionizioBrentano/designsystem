import type { InputHTMLAttributes, ReactNode } from 'react'

type PropsOpcao = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> & {
  id: string
  tipo?: 'radio' | 'checkbox'
  rotulo: ReactNode
  descricao?: string
}

/** Escolha única (radio) ou marcação (checkbox); a linha inteira, com pelo menos 44px, aceita o toque. */
export function Opcao({ id, tipo = 'radio', rotulo, descricao, className, ...resto }: PropsOpcao) {
  return (
    <label className={['ds-opcao', className ?? ''].join(' ').trim()} htmlFor={id}>
      <input {...resto} id={id} type={tipo} className="ds-opcao__controle" />
      <span className="ds-opcao__texto">
        <span className="ds-opcao__rotulo">{rotulo}</span>
        {descricao ? <span className="ds-opcao__descricao">{descricao}</span> : null}
      </span>
    </label>
  )
}
