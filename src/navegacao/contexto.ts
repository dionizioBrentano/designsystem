/**
 * Menu de contexto do celular (PROJETO.md do enfaci.com.br, itens 3.2 e 3.3): a trilha até a página, o ramo em foco e
 * os outros ramos do topo. Todo item tem página; o item final é o procedimento.
 */
export interface NoMenu {
  titulo: string
  href: string
  filhos: NoMenu[]
}

export interface ContextoMenu {
  trilha: NoMenu[]
  emFoco: NoMenu[]
  outros: NoMenu[]
}

export function contextoMenu(arvore: NoMenu[], hrefAtual: string): ContextoMenu {
  const trilha = caminhoAte(arvore, hrefAtual) ?? []
  const atual = trilha.at(-1)

  if (atual === undefined) {
    return { trilha: [], emFoco: arvore, outros: [] }
  }

  const pai = trilha.at(-2)
  const emFoco = atual.filhos.length > 0 ? atual.filhos : (pai?.filhos ?? arvore)
  const outros = emFoco === arvore ? [] : arvore.filter((no) => no !== trilha[0])

  return { trilha, emFoco, outros }
}

function caminhoAte(nos: NoMenu[], href: string): NoMenu[] | null {
  for (const no of nos) {
    if (no.href === href) {
      return [no]
    }

    const abaixo = caminhoAte(no.filhos, href)

    if (abaixo !== null) {
      return [no, ...abaixo]
    }
  }

  return null
}
