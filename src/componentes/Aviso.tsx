import type { ReactNode } from 'react'
import { papelAviso, type TipoAviso } from './formatos.ts'

interface PropsAviso {
  tipo?: TipoAviso
  titulo: string
  children?: ReactNode
  acao?: ReactNode
}

/**
 * Aviso com o que aconteceu e o que fazer (item 1.12 de definicoes\1-fontes-e-regras.md: nunca código de erro, sempre
 * mensagem compreensível com a instrução); a ação, quando houver, fica logo abaixo do texto.
 */
export function Aviso({ tipo = 'informacao', titulo, children, acao }: PropsAviso) {
  return (
    <div className={`ds-aviso ds-aviso--${tipo}`} role={papelAviso(tipo)}>
      <p className="ds-aviso__titulo">{titulo}</p>
      {children ? <div className="ds-aviso__texto">{children}</div> : null}
      {acao ? <div className="ds-aviso__acao">{acao}</div> : null}
    </div>
  )
}
