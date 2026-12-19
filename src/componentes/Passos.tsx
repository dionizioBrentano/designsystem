export interface Passo {
  titulo: string
  texto: string
}

/** Passos numerados de um fluxo (ex.: o fluxo da assistência), na ordem em que acontecem. */
export function Passos({ itens }: { itens: Passo[] }) {
  return (
    <ol className="ds-passos">
      {itens.map((passo) => (
        <li key={passo.titulo} className="ds-passos__item">
          <h3 className="ds-passos__titulo">{passo.titulo}</h3>
          <p>{passo.texto}</p>
        </li>
      ))}
    </ol>
  )
}
