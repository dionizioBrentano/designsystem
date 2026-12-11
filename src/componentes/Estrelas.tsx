import { MAXIMO_ESTRELAS, rotuloEstrelas } from './formatos.ts'

const PASSOS = Array.from({ length: MAXIMO_ESTRELAS }, (_, i) => i + 1)

/** Nota de 0 a 5 só para leitura. */
export function Estrelas({ estrelas }: { estrelas: number }) {
  return (
    <span className="ds-estrelas" role="img" aria-label={rotuloEstrelas(estrelas)}>
      {PASSOS.map((passo) => (
        <span key={passo} className={passo <= estrelas ? 'ds-estrelas__cheia' : 'ds-estrelas__vazia'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  )
}

interface PropsEscolherEstrelas {
  nome: string
  legenda: string
  valor: number | null
  aoEscolher: (estrelas: number) => void
}

/** Escolha da nota de 0 a 5 (avaliação do profissional), como grupo de opções acessível pelo teclado. */
export function EscolherEstrelas({ nome, legenda, valor, aoEscolher }: PropsEscolherEstrelas) {
  return (
    <fieldset className="ds-escolher-estrelas">
      <legend className="ds-escolher-estrelas__legenda">{legenda}</legend>
      {[0, ...PASSOS].map((passo) => (
        <label key={passo} className="ds-escolher-estrelas__opcao">
          <input type="radio" name={nome} value={passo} checked={valor === passo} onChange={() => aoEscolher(passo)} />
          <span aria-hidden="true">{passo === 0 ? '0' : '★'.repeat(passo)}</span>
          <span className="ds-oculto">{rotuloEstrelas(passo)}</span>
        </label>
      ))}
    </fieldset>
  )
}
