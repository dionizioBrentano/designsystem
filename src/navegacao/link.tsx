import type { ReactNode } from 'react'

export interface PropsLink {
  href: string
  className?: string
  children: ReactNode
  'aria-current'?: 'page'
  onClick?: () => void
}

/** Componente de link; o frontend pode passar o Link do Next, para navegar sem recarregar a página. */
export type ComponenteLink = (props: PropsLink) => ReactNode

export function LinkPadrao({ children, ...resto }: PropsLink) {
  return <a {...resto}>{children}</a>
}
