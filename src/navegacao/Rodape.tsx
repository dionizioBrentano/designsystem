import { LinkPadrao, type ComponenteLink } from './link.tsx'
import { LinkContatoProtegido } from './LinkContatoProtegido.tsx'

export interface LinkRodape {
  rotulo: string
  href: string
}

/** Contato com o destino protegido: codigo vem de codificarContato; reserva é a página para quem estiver sem JavaScript. */
export interface ContatoRodape {
  rotulo: string
  codigo: string
  reserva: string
}

interface PropsRodape {
  nome: string
  assinatura?: string
  /** Responsável técnico e registro no conselho (item 6.28): todo domínio cliente tem um. */
  responsavelTecnico?: string
  contatos: ContatoRodape[]
  links?: LinkRodape[]
  Link?: ComponenteLink
}

/** Rodapé com a assinatura completa e os contatos, com o destino protegido (PROJETO.md do enfaci.com.br, itens 3.1 e 8.3). */
export function Rodape({ nome, assinatura, responsavelTecnico, contatos, links = [], Link = LinkPadrao }: PropsRodape) {
  return (
    <footer className="ds-rodape">
      <p className="ds-rodape__nome">{nome}</p>
      {assinatura ? <p className="ds-rodape__assinatura">{assinatura}</p> : null}
      {responsavelTecnico ? <p className="ds-rodape__responsavel">{responsavelTecnico}</p> : null}
      <ul className="ds-rodape__lista" aria-label="Contatos">
        {contatos.map((contato) => (
          <li key={contato.rotulo}>
            <LinkContatoProtegido className="ds-rodape__link" codigo={contato.codigo} reserva={contato.reserva}>
              {contato.rotulo}
            </LinkContatoProtegido>
          </li>
        ))}
      </ul>
      {links.length > 0 ? (
        <ul className="ds-rodape__lista">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="ds-rodape__link" href={link.href}>
                {link.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </footer>
  )
}
