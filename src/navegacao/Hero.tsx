import { classesBotao } from '../componentes/atributos.ts'
import { LinkPadrao, type ComponenteLink } from './link.tsx'

export interface ChamadaHero {
  rotulo: string
  href: string
}

interface PropsHero {
  titulo: string
  descricao: string
  imagem?: { src: string; alt?: string }
  chamada1?: ChamadaHero
  chamada2?: ChamadaHero
  Link?: ComponenteLink
}

/**
 * Hero do modelo único de página (PROJETO.md do enfaci.com.br, itens 4 e 6): imagem, título, descrição e duas chamadas
 * com cores diferentes, na ordem do projeto; a chamada 2 ("Contratar agora") é a principal, na cor primária. Serve também à página de alerta (item 6.8).
 */
export function Hero({ titulo, descricao, imagem, chamada1, chamada2, Link = LinkPadrao }: PropsHero) {
  return (
    <section className="ds-hero">
      {imagem ? <img className="ds-hero__imagem" src={imagem.src} alt={imagem.alt ?? ''} /> : null}
      <div className="ds-hero__conteudo">
        <h1 className="ds-hero__titulo">{titulo}</h1>
        <p className="ds-hero__descricao">{descricao}</p>
        {chamada1 || chamada2 ? (
          <div className="ds-hero__chamadas">
            {chamada1 ? (
              <Link href={chamada1.href} className={classesBotao({ variante: 'destaque', larguraTotal: true })}>
                {chamada1.rotulo}
              </Link>
            ) : null}
            {chamada2 ? (
              <Link href={chamada2.href} className={classesBotao({ variante: 'primaria', larguraTotal: true })}>
                {chamada2.rotulo}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
