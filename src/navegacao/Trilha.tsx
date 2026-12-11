import { LinkPadrao, type ComponenteLink } from './link.tsx'
import { dadosEstruturadosTrilha, jsonSeguroParaScript, type ItemTrilha } from './trilha.ts'

interface PropsTrilha {
  itens: ItemTrilha[]
  origem?: string
  Link?: ComponenteLink
}

/**
 * Trilha de navegação (modelo único de página, PROJETO.md do enfaci.com.br, item 4); o último item é a página atual.
 * Com a origem do site, publica também os dados estruturados para os buscadores.
 */
export function Trilha({ itens, origem, Link = LinkPadrao }: PropsTrilha) {
  if (itens.length === 0) {
    return null
  }

  return (
    <nav className="ds-trilha" aria-label="Trilha de navegação">
      <ol className="ds-trilha__lista">
        {itens.map((item, indice) => (
          <li key={item.href} className="ds-trilha__item">
            {indice === itens.length - 1 ? (
              <span aria-current="page">{item.titulo}</span>
            ) : (
              <Link href={item.href} className="ds-trilha__link">
                {item.titulo}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {origem ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonSeguroParaScript(dadosEstruturadosTrilha(itens, origem)) }}
        />
      ) : null}
    </nav>
  )
}
