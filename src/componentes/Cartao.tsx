import type { HTMLAttributes, ReactNode } from 'react'

type PropsCartao = HTMLAttributes<HTMLElement> & { titulo?: ReactNode }

/** Bloco de conteúdo sobre a superfície; com título, vira uma seção nomeada. */
export function Cartao({ titulo, className, children, ...resto }: PropsCartao) {
  return (
    <section {...resto} className={['ds-cartao', className ?? ''].join(' ').trim()}>
      {titulo ? <h2 className="ds-cartao__titulo">{titulo}</h2> : null}
      {children}
    </section>
  )
}
