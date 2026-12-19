import { classesBotao } from '../componentes/atributos.ts'
import { LinkPadrao, type ComponenteLink } from './link.tsx'

export interface ChamadaHero {
  rotulo: string
  href: string
}

interface PropsHero {
  titulo: string
  cartola?: string
  descricao?: string
  imagem?: { src: string; alt?: string }
  chamada1?: ChamadaHero
  chamada2?: ChamadaHero
  Link?: ComponenteLink
}

/**
 * Hero do modelo único de página (PROJETO.md do enfaci.com.br, itens 4 e 6): imagem de fundo com movimento lento da
 * direita para a esquerda (parado para quem pede menos movimento), título, cartola logo abaixo, descrição e duas
 * chamadas: a 1 em texto sobre a primária, a 2 em acento sobre a primária. Serve também à página de alerta (item 6.8).
 */
export function Hero({ titulo, cartola, descricao, imagem, chamada1, chamada2, Link = LinkPadrao }: PropsHero) {
  return (
    <section className={imagem ? 'ds-hero ds-hero--com-fundo' : 'ds-hero'}>
      {imagem ? (
        <div className="ds-hero__fundo" aria-hidden={imagem.alt ? undefined : true}>
          <img className="ds-hero__imagem" src={imagem.src} alt={imagem.alt ?? ''} />
        </div>
      ) : null}
      <div className="ds-hero__conteudo">
        <h1 className="ds-hero__titulo">{titulo}</h1>
        {cartola ? <p className="ds-hero__cartola">{cartola}</p> : null}
        {descricao ? <p className="ds-hero__descricao">{descricao}</p> : null}
        {chamada1 || chamada2 ? (
          <div className="ds-hero__chamadas">
            {chamada1 ? (
              <Link href={chamada1.href} className={classesBotao({ variante: 'primaria', larguraTotal: true })}>
                {chamada1.rotulo}
              </Link>
            ) : null}
            {chamada2 ? (
              <Link href={chamada2.href} className={classesBotao({ variante: 'acento', larguraTotal: true })}>
                {chamada2.rotulo}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
