/**
 * Dados estruturados da trilha de navegação (https://schema.org/BreadcrumbList), lidos pelos buscadores; o site vive
 * de marketing de conteúdo (PROJETO.md do enfaci.com.br, item 2.1).
 */
export interface ItemTrilha {
  titulo: string
  href: string
}

export function dadosEstruturadosTrilha(itens: ItemTrilha[], origem: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((item, indice) => ({
      '@type': 'ListItem',
      position: indice + 1,
      name: item.titulo,
      item: new URL(item.href, origem).toString(),
    })),
  }
}

/** JSON para dentro de <script>: o "<" vira \u003c, e nenhum texto consegue fechar a tag. */
export function jsonSeguroParaScript(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, '\\u003c')
}
