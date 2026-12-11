import type { InputHTMLAttributes, ReactNode } from 'react'
import { atributosCampo } from './atributos.ts'

type PropsCampo = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  id: string
  rotulo: string
  dica?: string
  erro?: string
}

/** Campo de texto com rótulo, dica e erro ligados ao leitor de tela. */
export function Campo({ id, rotulo, dica, erro, className, ...resto }: PropsCampo) {
  const { idDica, idErro, atributos } = atributosCampo(id, dica, erro)

  return (
    <Moldura id={id} rotulo={rotulo} dica={dica} erro={erro} idDica={idDica} idErro={idErro}>
      <input {...resto} {...atributos} id={id} className={['ds-campo__controle', className ?? ''].join(' ').trim()} />
    </Moldura>
  )
}

interface PropsMoldura {
  id: string
  rotulo: string
  dica?: string
  erro?: string
  idDica: string
  idErro: string
  children: ReactNode
}

/** Rótulo, controle, dica e erro na ordem de leitura; usada pelo Campo e pela Selecao. */
export function Moldura({ id, rotulo, dica, erro, idDica, idErro, children }: PropsMoldura) {
  return (
    <div className={erro ? 'ds-campo ds-campo--erro' : 'ds-campo'}>
      <label className="ds-campo__rotulo" htmlFor={id}>
        {rotulo}
      </label>
      {children}
      {dica ? (
        <p className="ds-campo__dica" id={idDica}>
          {dica}
        </p>
      ) : null}
      {erro ? (
        <p className="ds-campo__erro" id={idErro} role="alert">
          {erro}
        </p>
      ) : null}
    </div>
  )
}
