import type { PapelCor } from '../tokens/papeis.ts'

/**
 * Arquivo de identidade visual de cada frontend (itens 6.5 e 6.14 de definicoes\6-frontends.md; PROJETO.md do
 * enfaci.com.br, itens 2.4 e 2.5): nome, assinatura, valor de cada papel de cor, fontes, logotipo e contatos.
 */
export interface IdentidadeVisual {
  nome: string
  assinatura?: string
  cores: Record<PapelCor, string>
  fontes: { texto: string; titulo: string }
  logotipo: { arquivo: string; texto_alternativo: string }
  contatos: Record<string, string>
}
