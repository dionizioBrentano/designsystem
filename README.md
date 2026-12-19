# designsystem

Design system sem marca dos frontends do Posto de Enfermagem: tokens, gerador de tokens e componentes React.
Definições: itens 6.5 e 6.14 de `definicoes\6-frontends.md` e itens 2.2 a 2.6 do `PROJETO.md` do enfaci.com.br.

Regras:
- nenhuma cor fixa: os componentes usam só papéis de cor; o valor de cada papel vem da identidade visual do frontend;
- nenhum valor solto de espaço, raio, sombra ou texto: só as escalas abaixo;
- mobile first: o estilo base é o do celular; telas maiores só acrescentam, com `min-width` (768, 992 e 1200 px);
- alvo de toque de pelo menos 44px;
- toda falha mostrada à pessoa é mensagem compreensível com a instrução do que fazer (item 1.12 de
  `definicoes\1-fontes-e-regras.md`), pelo componente `Aviso`.

## Uso num frontend Next

1. Dependência pelo Git, numa versão marcada: `"designsystem": "github:dionizioBrentano/designsystem#v0.1.0"`.
2. `next.config`: `transpilePackages: ['designsystem']` (o pacote entrega o código TypeScript, sem build).
3. `tsconfig.json` do frontend: `"allowImportingTsExtensions": true` (os arquivos do pacote importam com `.ts`).
4. CSS, uma vez, no layout, nesta ordem: `designsystem/css/escalas.css`, `designsystem/css/base.css`,
   `designsystem/css/componentes.css`.
5. Identidade visual: o layout lê `identidade-visual.json`, confere com `validarIdentidadeVisual` e escreve o resultado
   de `gerarCssIdentidade` num `<style>`. No build estático, as variáveis saem prontas no HTML.

Saídas do pacote: `designsystem/tokens`, `designsystem/identidade`, `designsystem/componentes`,
`designsystem/navegacao` e os três arquivos CSS.

## Identidade visual

Arquivo de cada frontend (`identidade-visual.json`):

```json
{
  "nome": "Nome do frontend",
  "assinatura": "Frase que acompanha o nome",
  "cores": {
    "fundo": "#ffffff", "superficie": "#f4f6f8", "texto": "#1a1a1a", "texto-suave": "#4a4f55",
    "borda": "#c9ced4", "primaria": "#0b5cad", "sobre-primaria": "#ffffff", "destaque": "#8a4b00", "erro": "#b00020"
  },
  "fontes": { "texto": "Arial, sans-serif", "titulo": "Georgia, serif" },
  "logotipo": { "arquivo": "/logotipo.svg", "texto_alternativo": "Nome do frontend" },
  "contatos": { "whatsapp": "5551999990000", "whatsapp_exibicao": "(51) 99999-0000" }
}
```

`validarIdentidadeVisual` recusa, numa mensagem só com todos os problemas:
- campo ausente;
- cor fora de `#rgb` ou `#rrggbb`;
- fonte com caractere fora de letras, números, espaço, vírgula, aspas e hífen (cores e fontes vão para dentro de um
  `<style>`);
- par sem contraste de leitura pela WCAG 2.2 AA: 4,5:1 para texto e texto suave sobre fundo e superfície,
  sobre-primária sobre primária e erro sobre fundo; 3:1 para destaque sobre fundo.

## Tokens

| Token | Valores | Uso |
| --- | --- | --- |
| `--cor-<papel>` | da identidade visual | fundo, superficie, texto, texto-suave, borda, primaria, sobre-primaria, destaque, erro |
| `--fonte-texto`, `--fonte-titulo` | da identidade visual | corpo e títulos |
| `--espaco-1` a `--espaco-6` | 0,25 · 0,5 · 0,75 · 1 · 1,5 · 2 rem | margens e espaçamentos |
| `--raio-1` a `--raio-3` | 0,25 · 0,5 · 1 rem | cantos |
| `--sombra-1`, `--sombra-2` | feitas com `--cor-texto` | elevação |
| `--texto-1` a `--texto-4` | 0,875 · 1 · 1,25 · 1,5 rem (a partir de 992px, 3 e 4 crescem) | tamanho do texto |
| `--alvo-toque` | 2,75 rem (44px) | altura mínima de tudo que se toca |
| `--altura-cabecalho` | 3,5 rem (56px) | cabeçalho |

Em TypeScript (`designsystem/tokens`): `PAPEIS_COR`, `variavelCor`, `ESCALAS`, `variavelEscala` e `VIRADAS`.

## Componentes (`designsystem/componentes`)

- `Botao`: variantes `primaria` (padrão), `secundaria` e `destaque`; `larguraTotal` (só no celular); `carregando`
  bloqueia novo toque. `LinkBotao` e `classesBotao` dão a mesma aparência a um link.
- `Campo` e `Selecao`: `id`, `rotulo`, `dica` e `erro`; o erro marca o controle como inválido e é lido junto com o
  rótulo. `Selecao` recebe `itens` (`valor`, `rotulo`) e `instrucao` (primeira linha, sem valor).
- `Opcao`: `tipo` `radio` (padrão) ou `checkbox`, `rotulo` e `descricao`; a linha inteira aceita o toque.
- `Cartao`: bloco sobre a superfície; com `titulo`, vira seção nomeada.
- `Aviso`: `tipo` `informacao`, `sucesso`, `atencao` ou `erro`; `titulo`, texto e `acao`. O erro é lido na hora.
- `Carregando`: indicador com texto; sem animação quando a pessoa pede menos movimento.
- `Valor`: `centavos` em reais (`formatarCentavos`); `total` em destaque.
- `Estrelas` (leitura) e `EscolherEstrelas` (nota de 0 a 5, por teclado ou toque).

## Navegação (`designsystem/navegacao`)

Todos aceitam `Link` (ex.: o Link do Next); sem ele, usam `<a>`.
- `Cabecalho`: 56px; no celular só logotipo, `acao` e o botão Menu; o painel do menu mostra a assinatura; Esc fecha.
  `menu` recebe a função que fecha o painel. Com `menuAbertoNoDesktop`, a partir de 992px o mesmo `menu` fica sempre
  aberto no cabeçalho, sem a `acao` e sem o botão Menu (a ação vai para a barra de topo). É componente de cliente
  (`'use client'`).
- `MenuContexto`: `arvore` (`NoMenu`: `titulo`, `href`, `filhos`) e `hrefAtual`; mostra a trilha, o ramo em foco e os
  outros ramos (`contextoMenu`). O frontend converte o menu da API para `NoMenu`.
- `Trilha`: `itens` (`titulo`, `href`); o último é a página atual. Com `origem`, publica o BreadcrumbList do
  schema.org para os buscadores.
- `BarraTopo`: `contato` protegido, `links` (um pode ter `destaque`) e `acao`, que só aparece a partir de 992px.
- `Hero`: `titulo`, `descricao` (opcional), `imagem`, `chamada1` (borda de destaque) e `chamada2` (primária); chamadas opcionais,
  para a página de alerta.
- `Rodape`: `nome`, `assinatura`, `responsavelTecnico`, `contatos` e `links`.

## Conferência

- `npm run testes`: testes com o executor do Node (`node --test`), sem ferramenta extra; o JSX fica fora dos testes, e
  as regras testáveis ficam em arquivos `.ts`.
- `npm run tipos`: `tsc --noEmit`.
- `npm run lint`: ESLint.
