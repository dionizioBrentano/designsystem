import type { ReactNode } from 'react'
import { classesBotao } from '../componentes/atributos.ts'
import { LinkContatoProtegido } from './LinkContatoProtegido.tsx'

interface PropsRodapeContexto {
  titulo: string
  texto: ReactNode
  chamada?: { rotulo: string; href: string }
  /** Contato com o destino protegido (codificarContato), como na barra de topo. */
  contato?: { rotulo: string; codigo: string; reserva: string }
}

/**
 * Rodapé de contexto: fecha o conteúdo da página com informações sobre o que foi apresentado, antes do rodapé geral
 * do site. Cada página escolhe o seu texto e a sua chamada.
 */
export function RodapeContexto({ titulo, texto, chamada, contato }: PropsRodapeContexto) {
  return (
    <aside className="ds-rodape-contexto" aria-label={titulo}>
      <h2 className="ds-rodape-contexto__titulo">{titulo}</h2>
      <div className="ds-rodape-contexto__texto">{texto}</div>
      {chamada || contato ? (
        <p className="ds-rodape-contexto__acoes">
          {chamada ? (
            <a className={classesBotao({ variante: 'acento' })} href={chamada.href}>
              {chamada.rotulo}
            </a>
          ) : null}
          {contato ? (
            <LinkContatoProtegido className="ds-rodape-contexto__contato" codigo={contato.codigo} reserva={contato.reserva}>
              {contato.rotulo}
            </LinkContatoProtegido>
          ) : null}
        </p>
      ) : null}
    </aside>
  )
}
