'use client'

import { useEffect, useId, useState, type ReactNode } from 'react'
import { LinkPadrao, type ComponenteLink } from './link.tsx'

interface PropsCabecalho {
  logotipo: { arquivo: string; texto_alternativo: string }
  assinatura?: string
  inicio?: string
  acao?: ReactNode
  /**
   * Desktop (item 6.27): a partir de 992px, o mesmo `menu` fica sempre aberto no cabeçalho, no lugar da ação e do botão
   * Menu (a ação vai para a barra de topo).
   */
  menuAbertoNoDesktop?: boolean
  menu: (fechar: () => void) => ReactNode
  Link?: ComponenteLink
}

/**
 * Cabeçalho de 56px (PROJETO.md do enfaci.com.br, item 3.1): no celular só o logotipo, o botão do menu e a ação (ex.:
 * Entrar); a assinatura completa aparece no menu aberto e, a partir de 992px, ao lado do logotipo.
 */
export function Cabecalho({ logotipo, assinatura, inicio = '/', acao, menuAbertoNoDesktop = false, menu, Link = LinkPadrao }: PropsCabecalho) {
  const [aberto, setAberto] = useState(false)
  const idPainel = useId()
  const fechar = () => setAberto(false)

  useEffect(() => {
    if (!aberto) {
      return
    }

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        setAberto(false)
      }
    }
    document.addEventListener('keydown', aoTeclar)

    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  return (
    <header className={menuAbertoNoDesktop ? 'ds-cabecalho ds-cabecalho--menu-aberto' : 'ds-cabecalho'}>
      <div className="ds-cabecalho__barra">
        <Link href={inicio} className="ds-cabecalho__marca">
          <img className="ds-cabecalho__logotipo" src={logotipo.arquivo} alt={logotipo.texto_alternativo} />
          {assinatura ? <span className="ds-cabecalho__assinatura">{assinatura}</span> : null}
        </Link>
        {menuAbertoNoDesktop ? <div className="ds-cabecalho__menu-aberto">{menu(fechar)}</div> : null}
        <div className="ds-cabecalho__acoes">
          {acao}
          <button
            type="button"
            className="ds-cabecalho__botao-menu"
            aria-expanded={aberto}
            aria-controls={idPainel}
            onClick={() => setAberto(!aberto)}
          >
            {aberto ? 'Fechar' : 'Menu'}
          </button>
        </div>
      </div>
      <div id={idPainel} className="ds-cabecalho__painel" hidden={!aberto}>
        {assinatura ? <p className="ds-cabecalho__assinatura-menu">{assinatura}</p> : null}
        {menu(fechar)}
      </div>
    </header>
  )
}
