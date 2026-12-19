import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gerarCssIdentidade, razaoContraste, validarIdentidadeVisual } from './index.ts'

const valida = {
  nome: 'Clínica Exemplo',
  assinatura: 'Cuidado em casa',
  cores: {
    fundo: '#ffffff',
    superficie: '#f4f6f8',
    texto: '#1a1a1a',
    'texto-suave': '#4a4f55',
    borda: '#c9ced4',
    primaria: '#0b5cad',
    'sobre-primaria': '#ffffff',
    destaque: '#8a4b00',
    acento: '#ffd54f',
    erro: '#b00020',
  },
  fontes: { texto: 'Arial, sans-serif', titulo: 'Georgia, serif' },
  logotipo: { arquivo: '/logotipo.svg', texto_alternativo: 'Clínica Exemplo' },
  contatos: { whatsapp: '5551999990000', whatsapp_exibicao: '(51) 99999-0000' },
}

test('gera as variáveis de cada papel e das fontes', () => {
  const css = gerarCssIdentidade(validarIdentidadeVisual(valida))

  assert.match(css, /^:root \{\n/)
  assert.match(css, /--cor-fundo: #ffffff;/)
  assert.match(css, /--cor-sobre-primaria: #ffffff;/)
  assert.match(css, /--fonte-titulo: Georgia, serif;/)
  assert.equal(css.match(/--cor-/g)?.length, 10)
})

test('lista todos os problemas de uma vez', () => {
  const cores = { ...valida.cores, borda: undefined, primaria: 'red; } body { display: none' }
  const dados = { ...valida, cores, fontes: { texto: 'Arial', titulo: 'x</style>' }, logotipo: {} }

  assert.throws(() => validarIdentidadeVisual(dados), (erro: Error) => {
    assert.match(erro.message, /cores\.borda/)
    assert.match(erro.message, /cores\.primaria/)
    assert.match(erro.message, /fontes\.titulo/)
    assert.match(erro.message, /logotipo\.arquivo/)
    return true
  })
})

test('recusa par de cores sem contraste suficiente para leitura', () => {
  const dados = { ...valida, cores: { ...valida.cores, 'texto-suave': '#bbbbbb' } }

  assert.throws(() => validarIdentidadeVisual(dados), /texto-suave sobre fundo/)
})

test('razão de contraste segue a fórmula da WCAG', () => {
  assert.equal(Math.round(razaoContraste('#000000', '#ffffff') * 100) / 100, 21)
  assert.equal(razaoContraste('#fff', '#ffffff'), 1)
})

test('recusa o que não é objeto', () => {
  assert.throws(() => validarIdentidadeVisual(null), /identidade visual/)
})
