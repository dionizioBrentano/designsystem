/** Indicador de espera com texto, para quem não vê a animação; a animação para quando a pessoa pede menos movimento. */
export function Carregando({ texto = 'Carregando...' }: { texto?: string }) {
  return (
    <div className="ds-carregando" role="status">
      <span className="ds-carregando__indicador" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  )
}
