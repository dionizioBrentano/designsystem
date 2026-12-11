import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatarCentavos, papelAviso, rotuloEstrelas } from './formatos.ts'

test('centavos viram reais no formato brasileiro', () => {
  assert.equal(formatarCentavos(12345), 'R$\u00a0123,45')
  assert.equal(formatarCentavos(123456789), 'R$\u00a01.234.567,89')
  assert.equal(formatarCentavos(0), 'R$\u00a00,00')
  assert.throws(() => formatarCentavos(10.5), /centavos/)
})

test('estrelas têm rótulo para o leitor de tela e aceitam só de 0 a 5', () => {
  assert.equal(rotuloEstrelas(4), '4 de 5 estrelas')
  assert.equal(rotuloEstrelas(1), '1 de 5 estrelas')
  assert.equal(rotuloEstrelas(0), '0 de 5 estrelas')
  assert.throws(() => rotuloEstrelas(6), /estrelas/)
  assert.throws(() => rotuloEstrelas(2.5), /estrelas/)
})

test('aviso de erro é lido na hora; os demais, quando o leitor puder', () => {
  assert.equal(papelAviso('erro'), 'alert')
  assert.equal(papelAviso('informacao'), 'status')
  assert.equal(papelAviso('atencao'), 'status')
  assert.equal(papelAviso('sucesso'), 'status')
})
