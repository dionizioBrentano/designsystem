/**
 * Razão de contraste da WCAG 2.2 entre duas cores #rgb ou #rrggbb
 * (https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio e #dfn-relative-luminance).
 */
export function razaoContraste(cor1: string, cor2: string): number {
  const [clara, escura] = [luminancia(cor1), luminancia(cor2)].sort((a, b) => b - a)

  return (clara + 0.05) / (escura + 0.05)
}

function luminancia(cor: string): number {
  const hex = cor.slice(1)
  const completo = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex
  const [r, g, b] = [0, 2, 4].map((i) => {
    const canal = parseInt(completo.slice(i, i + 2), 16) / 255

    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
