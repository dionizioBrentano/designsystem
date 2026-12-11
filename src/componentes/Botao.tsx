import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { classesBotao, type OpcoesBotao } from './atributos.ts'

type PropsBotao = ButtonHTMLAttributes<HTMLButtonElement> & Omit<OpcoesBotao, 'classe'> & { carregando?: boolean }

/** Botão com alvo de toque de 44px; enquanto carrega, fica ocupado e não aceita outro toque. */
export function Botao({ variante, larguraTotal, carregando = false, className, disabled, type = 'button', children, ...resto }: PropsBotao) {
  return (
    <button
      {...resto}
      type={type}
      className={classesBotao({ variante, larguraTotal, classe: className })}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
    >
      {children}
    </button>
  )
}

type PropsLinkBotao = AnchorHTMLAttributes<HTMLAnchorElement> & Omit<OpcoesBotao, 'classe'> & { href: string }

/** Link com aparência de botão, para as chamadas que levam a outra página. */
export function LinkBotao({ variante, larguraTotal, className, children, ...resto }: PropsLinkBotao) {
  return (
    <a {...resto} className={classesBotao({ variante, larguraTotal, classe: className })}>
      {children}
    </a>
  )
}
