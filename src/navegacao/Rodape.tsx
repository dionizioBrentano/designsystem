import { LinkPadrao, type ComponenteLink } from './link.tsx'

export interface LinkRodape {
  rotulo: string
  href: string
}

interface PropsRodape {
  nome: string
  assinatura?: string
  contatos: LinkRodape[]
  links?: LinkRodape[]
  Link?: ComponenteLink
}

/** Rodapé com a assinatura completa e os contatos (PROJETO.md do enfaci.com.br, itens 3.1 e 8.3). */
export function Rodape({ nome, assinatura, contatos, links = [], Link = LinkPadrao }: PropsRodape) {
  return (
    <footer className="ds-rodape">
      <p className="ds-rodape__nome">{nome}</p>
      {assinatura ? <p className="ds-rodape__assinatura">{assinatura}</p> : null}
      <ul className="ds-rodape__lista" aria-label="Contatos">
        {contatos.map((contato) => (
          <li key={contato.href}>
            <a className="ds-rodape__link" href={contato.href}>
              {contato.rotulo}
            </a>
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
