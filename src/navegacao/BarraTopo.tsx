import type { ReactNode } from 'react'
import { LinkPadrao, type ComponenteLink } from './link.tsx'
import { LinkContatoProtegido } from './LinkContatoProtegido.tsx'

/** Contato com o destino protegido: codigo vem de codificarContato; reserva é a página para quem estiver sem JavaScript. */
export interface ContatoBarraTopo {
  rotulo: string
  codigo: string
  reserva: string
  icone?: ReactNode
}

export interface LinkBarraTopo {
  rotulo: string
  href: string
  destaque?: boolean
}

interface PropsBarraTopo {
  contato: ContatoBarraTopo
  links: LinkBarraTopo[]
  /** Ação do desktop (ex.: Entrar): só aparece a partir de 992px; no celular ela fica no cabeçalho (item 6.27). */
  acao?: ReactNode
  Link?: ComponenteLink
}

/**
 * Barra acima do cabeçalho: à esquerda o contato direto (ex.: WhatsApp, aberto em outra aba no clique, sem o número no
 * HTML); à direita os links do site, com um deles em destaque. Sem marca: o ícone e os textos vêm do frontend.
 */
export function BarraTopo({ contato, links, acao, Link = LinkPadrao }: PropsBarraTopo) {
  return (
    <div className="ds-barra-topo">
      <LinkContatoProtegido className="ds-barra-topo__contato" codigo={contato.codigo} reserva={contato.reserva}>
        {contato.icone ? (
          <span className="ds-barra-topo__icone" aria-hidden="true">
            {contato.icone}
          </span>
        ) : null}
        <span>{contato.rotulo}</span>
      </LinkContatoProtegido>
      <nav className="ds-barra-topo__links" aria-label="Atalhos">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={link.destaque ? 'ds-barra-topo__link ds-barra-topo__link--destaque' : 'ds-barra-topo__link'}
          >
            {link.rotulo}
          </Link>
        ))}
        {acao ? <div className="ds-barra-topo__acao">{acao}</div> : null}
      </nav>
    </div>
  )
}
