import { contextoMenu, type NoMenu } from './contexto.ts'
import { LinkPadrao, type ComponenteLink } from './link.tsx'

interface PropsMenuContexto {
  arvore: NoMenu[]
  hrefAtual: string
  Link?: ComponenteLink
  aoNavegar?: () => void
}

/** Menu de contexto: trilha, ramo em foco e outros ramos (PROJETO.md do enfaci.com.br, item 3.2). */
export function MenuContexto({ arvore, hrefAtual, Link = LinkPadrao, aoNavegar }: PropsMenuContexto) {
  const { trilha, emFoco, outros } = contextoMenu(arvore, hrefAtual)
  const lista = (nos: NoMenu[], classe: string) => (
    <ul className={classe}>
      {nos.map((no) => (
        <li key={no.href}>
          <Link
            href={no.href}
            className="ds-menu__item"
            aria-current={no.href === hrefAtual ? 'page' : undefined}
            onClick={aoNavegar}
          >
            {no.titulo}
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <nav className="ds-menu" aria-label="Menu">
      {trilha.length > 1 ? lista(trilha.slice(0, -1), 'ds-menu__trilha') : null}
      {lista(emFoco, 'ds-menu__foco')}
      {outros.length > 0 ? lista(outros, 'ds-menu__outros') : null}
    </nav>
  )
}
