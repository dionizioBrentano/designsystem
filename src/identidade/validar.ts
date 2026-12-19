import { PAPEIS_COR, type PapelCor } from '../tokens/papeis.ts'
import { razaoContraste } from './contraste.ts'
import type { IdentidadeVisual } from './tipos.ts'

const PADRAO_COR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i
const PADRAO_FONTE = /^[\p{L}\p{N} ,'"-]+$/u

/**
 * Pares que precisam de leitura confortável, como pede a WCAG 2.2 AA: texto 4,5:1; destaque (foco e realce) 3:1; acento
 * sobre a primária 3:1, porque só é usado em texto grande e em negrito (ex.: a chamada 2 do hero).
 */
const PARES_CONTRASTE: ReadonlyArray<[PapelCor, PapelCor, number]> = [
  ['texto', 'fundo', 4.5],
  ['texto', 'superficie', 4.5],
  ['texto-suave', 'fundo', 4.5],
  ['texto-suave', 'superficie', 4.5],
  ['sobre-primaria', 'primaria', 4.5],
  ['erro', 'fundo', 4.5],
  ['destaque', 'fundo', 3],
  ['acento', 'primaria', 3],
]

/**
 * Confere o arquivo de identidade visual e devolve-o tipado; em falha, lista todos os problemas numa mensagem só.
 * Cores e fontes vão para dentro de um <style>, por isso só passam formatos que não fecham a regra nem a tag.
 */
export function validarIdentidadeVisual(dados: unknown): IdentidadeVisual {
  if (!objeto(dados)) {
    throw new Error('O arquivo de identidade visual precisa ser um objeto JSON.')
  }

  const problemas: string[] = []
  const texto = (valor: unknown, campo: string, padrao?: RegExp): string => {
    if (typeof valor !== 'string' || valor.trim() === '' || (padrao !== undefined && !padrao.test(valor))) {
      problemas.push(campo)

      return ''
    }

    return valor.trim()
  }

  const coresBrutas = objeto(dados.cores) ? dados.cores : {}
  const cores = Object.fromEntries(
    PAPEIS_COR.map((papel) => [papel, texto(coresBrutas[papel], `cores.${papel}`, PADRAO_COR)]),
  ) as Record<PapelCor, string>
  const fontes = objeto(dados.fontes) ? dados.fontes : {}
  const logotipo = objeto(dados.logotipo) ? dados.logotipo : {}
  const contatos = objeto(dados.contatos) ? dados.contatos : {}

  const identidade: IdentidadeVisual = {
    nome: texto(dados.nome, 'nome'),
    cores,
    fontes: { texto: texto(fontes.texto, 'fontes.texto', PADRAO_FONTE), titulo: texto(fontes.titulo, 'fontes.titulo', PADRAO_FONTE) },
    logotipo: { arquivo: texto(logotipo.arquivo, 'logotipo.arquivo'), texto_alternativo: texto(logotipo.texto_alternativo, 'logotipo.texto_alternativo') },
    contatos: Object.fromEntries(Object.entries(contatos).map(([chave, valor]) => [chave, texto(valor, `contatos.${chave}`)])),
  }

  if (dados.assinatura !== undefined) {
    identidade.assinatura = texto(dados.assinatura, 'assinatura')
  }

  if (problemas.length > 0) {
    throw new Error(`Identidade visual com campos ausentes ou fora do formato: ${problemas.join(', ')}.`)
  }

  const semContraste = PARES_CONTRASTE.filter(([frente, fundo, minimo]) => razaoContraste(cores[frente], cores[fundo]) < minimo)

  if (semContraste.length > 0) {
    const pares = semContraste.map(([frente, fundo, minimo]) => `${frente} sobre ${fundo} (mínimo ${minimo}:1)`)
    throw new Error(`Identidade visual com contraste insuficiente para leitura: ${pares.join(', ')}.`)
  }

  return identidade
}

function objeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}
