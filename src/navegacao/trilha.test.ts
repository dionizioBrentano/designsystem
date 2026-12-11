import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dadosEstruturadosTrilha, jsonSeguroParaScript } from './trilha.ts'

const itens = [
  { titulo: 'Cuidados', href: '/grupo/cuidados/' },
  { titulo: 'Curativo simples', href: '/procedimento/curativo-simples/' },
]

test('trilha vira BreadcrumbList do schema.org com endereços completos', () => {
  assert.deepEqual(dadosEstruturadosTrilha(itens, 'https://enfaci.com.br'), {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Cuidados', item: 'https://enfaci.com.br/grupo/cuidados/' },
      { '@type': 'ListItem', position: 2, name: 'Curativo simples', item: 'https://enfaci.com.br/procedimento/curativo-simples/' },
    ],
  })
})

test('JSON dentro de <script> não fecha a tag', () => {
  const json = jsonSeguroParaScript({ nome: '</script><script>alert(1)</script>' })

  assert.doesNotMatch(json, /<\/script>/i)
  assert.deepEqual(JSON.parse(json), { nome: '</script><script>alert(1)</script>' })
})
