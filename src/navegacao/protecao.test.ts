import { test } from 'node:test'
import assert from 'node:assert/strict'
import { codificarContato, decodificarContato } from './protecao.ts'

const destino = 'https://wa.me/5551992946225'

test('o código volta ao destino original', () => {
  assert.equal(decodificarContato(codificarContato(destino)), destino)
})

test('o código não mostra o número nem o endereço', () => {
  const codigo = codificarContato(destino)

  assert.match(codigo, /^[0-9a-f]+$/)
  assert.ok(!codigo.includes('992946225'))
  assert.ok(!codigo.includes('wa.me'))
})
