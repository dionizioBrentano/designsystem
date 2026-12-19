import type { ReactNode } from 'react'

interface PropsModeloPagina {
  cabecalho: ReactNode
  hero?: ReactNode
  trilha?: ReactNode
  /** Rodapé de contexto (RodapeContexto): fecha o conteúdo, antes do rodapé geral do site. */
  contexto?: ReactNode
  children: ReactNode
}

/**
 * Divisões do modelo único de página, iguais em todo domínio cliente (só o logotipo e as cores mudam): hero, menu
 * (cabeçalho), trilha, conteúdo e rodapé de contexto; a barra de topo vem antes e o rodapé depois, no layout do site.
 * Celular: menu › hero › trilha › conteúdo. Desktop (992px): hero › menu › trilha › conteúdo, com o hero do tamanho
 * que deixa o menu na borda de baixo da tela. Ao rolar, o menu prende no topo e a trilha logo abaixo dele.
 */
export function ModeloPagina({ cabecalho, hero, trilha, contexto, children }: PropsModeloPagina) {
  return (
    <div className={hero ? 'ds-pagina ds-pagina--com-hero' : 'ds-pagina'}>
      {hero ? <div className="ds-pagina__hero">{hero}</div> : null}
      <div className="ds-pagina__menu">{cabecalho}</div>
      {trilha ? <div className="ds-pagina__trilha">{trilha}</div> : null}
      <main id="conteudo" className="ds-pagina__conteudo">
        {children}
      </main>
      {contexto ? <div className="ds-pagina__contexto">{contexto}</div> : null}
    </div>
  )
}
