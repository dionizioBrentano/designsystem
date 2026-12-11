import { test } from 'node:test'
import assert from 'node:assert/strict'
import { contextoMenu, type NoMenu } from './contexto.ts'

const no = (titulo: string, filhos: NoMenu[] = []): NoMenu => ({ titulo, href: `/${titulo}`, filhos })
const arvore = [
  no('cuidados', [no('curativos', [no('curativo-simples'), no('curativo-complexo')]), no('sondas')]),
  no('exames', [no('coleta')]),
  no('vacinas'),
]
const titulos = (nos: NoMenu[]) => nos.map((n) => n.titulo)

test('no submenu: trilha até ele, os filhos em foco e os outros ramos do topo', () => {
  const contexto = contextoMenu(arvore, '/curativos')

  assert.deepEqual(titulos(contexto.trilha), ['cuidados', 'curativos'])
  assert.deepEqual(titulos(contexto.emFoco), ['curativo-simples', 'curativo-complexo'])
  assert.deepEqual(titulos(contexto.outros), ['exames', 'vacinas'])
})

test('no procedimento (fim da trilha): os irmãos ficam em foco', () => {
  const contexto = contextoMenu(arvore, '/curativo-complexo')

  assert.deepEqual(titulos(contexto.trilha), ['cuidados', 'curativos', 'curativo-complexo'])
  assert.deepEqual(titulos(contexto.emFoco), ['curativo-simples', 'curativo-complexo'])
  assert.deepEqual(titulos(contexto.outros), ['exames', 'vacinas'])
})

test('item do topo sem filhos: o topo inteiro fica em foco', () => {
  const contexto = contextoMenu(arvore, '/vacinas')

  assert.deepEqual(titulos(contexto.trilha), ['vacinas'])
  assert.deepEqual(titulos(contexto.emFoco), ['cuidados', 'exames', 'vacinas'])
  assert.deepEqual(titulos(contexto.outros), [])
})

test('página fora do menu: o topo inteiro fica em foco, sem trilha', () => {
  const contexto = contextoMenu(arvore, '/pedidos')

  assert.deepEqual(contexto.trilha, [])
  assert.deepEqual(titulos(contexto.emFoco), ['cuidados', 'exames', 'vacinas'])
  assert.deepEqual(contexto.outros, [])
})
