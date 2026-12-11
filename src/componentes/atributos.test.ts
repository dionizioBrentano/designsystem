import { test } from 'node:test'
import assert from 'node:assert/strict'
import { atributosCampo, classesBotao } from './atributos.ts'

test('botão primário é o padrão e cada variante tem a sua classe', () => {
  assert.equal(classesBotao({}), 'ds-botao ds-botao--primaria')
  assert.equal(classesBotao({ variante: 'destaque', larguraTotal: true }), 'ds-botao ds-botao--destaque ds-botao--largura-total')
  assert.equal(classesBotao({ variante: 'secundaria', classe: 'extra' }), 'ds-botao ds-botao--secundaria extra')
})

test('campo sem dica nem erro não aponta descrição', () => {
  assert.deepEqual(atributosCampo('cep', undefined, undefined), {
    idDica: 'cep-dica',
    idErro: 'cep-erro',
    atributos: { 'aria-invalid': undefined, 'aria-describedby': undefined },
  })
})

test('campo com dica e erro aponta as duas e marca inválido', () => {
  const { atributos } = atributosCampo('cep', 'Só números', 'Informe o CEP com 8 números.')

  assert.equal(atributos['aria-invalid'], true)
  assert.equal(atributos['aria-describedby'], 'cep-dica cep-erro')
})
