import type { ReactNode } from 'react'
import { classesBotao } from './atributos.ts'

export interface ChamadaSecao {
  rotulo: string
  /** Âncora da própria página (ex.: #contratar) ou endereço. */
  href: string
}

interface PropsSecao {
  id?: string
  titulo: string
  children: ReactNode
  chamada?: ChamadaSecao
}

/** Seção do conteúdo da página: título, texto e, no fim, a chamada para a ação (ex.: Contrate agora). */
export function Secao({ id, titulo, children, chamada }: PropsSecao) {
  return (
    <section id={id} className="ds-secao">
      <h2 className="ds-secao__titulo">{titulo}</h2>
      <div className="ds-secao__corpo">{children}</div>
      {chamada ? (
        <p className="ds-secao__chamada">
          <a className={classesBotao({ variante: 'primaria' })} href={chamada.href}>
            {chamada.rotulo}
          </a>
        </p>
      ) : null}
    </section>
  )
}
