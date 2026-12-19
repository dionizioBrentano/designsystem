'use client'

import type { MouseEvent, ReactNode } from 'react'
import { decodificarContato } from './protecao.ts'

interface PropsLinkContatoProtegido {
  /** Destino codificado com codificarContato, no build. */
  codigo: string
  /** Página do próprio site para quem estiver sem JavaScript (ex.: /contato/). */
  reserva: string
  className?: string
  children: ReactNode
}

/** Link de contato cujo destino só existe no clique: o HTML leva o código e a página de reserva, nunca o número. */
export function LinkContatoProtegido({ codigo, reserva, className, children }: PropsLinkContatoProtegido) {
  function abrir(evento: MouseEvent<HTMLAnchorElement>) {
    evento.preventDefault()
    window.open(decodificarContato(codigo), '_blank', 'noopener,noreferrer')
  }

  return (
    <a className={className} href={reserva} onClick={abrir}>
      {children}
    </a>
  )
}
