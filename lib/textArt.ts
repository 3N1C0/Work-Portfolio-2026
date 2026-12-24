import { GLYPHS } from './ansiShadow'

export const IVORY = '#f3ecd8'
export const ART_ASPECT = 1.75 // cell height / width
const RAMP = '.:*&%#@'
const BOX = '═║╔╗╚╝'

/** One line of ANSI Shadow lettering, one blank column between letters. */
export function compose(line: string): string[] {
  const rows = ['', '', '', '', '', '']
  Array.from(line.toUpperCase()).forEach((ch, i) => {
    const g = GLYPHS[ch] ?? ['   ', '   ', '   ', '   ', '   ', '   ']
    for (let r = 0; r < 6; r++) rows[r] += (i ? ' ' : '') + g[r]
  })
  return rows
}

/** Replaces solid blocks with an ASCII ramp, lit from the top left (seeded, so it is stable). */
export function lit(art: string[]): string[] {
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const width = Math.max(...art.map((r) => r.length))
  return art.map((line, r) =>
    Array.from(line)
      .map((ch, c) => {
        if (ch !== '█') return ch
        const pos = (0.65 * r) / 5 + (0.35 * c) / width
        const i = Math.floor(pos * RAMP.length + rnd() * 1.2 - 0.6)
        return RAMP[Math.max(0, Math.min(RAMP.length - 1, i))]
      })
      .join('')
  )
}

export const artFont = (cw: number) =>
  `bold ${(cw / 0.6).toFixed(2)}px ui-monospace, "JetBrains Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace`

export const isBox = (c: string) => BOX.includes(c)

/** Double-line shadow characters are stroked, so rows join without seams. */
function box(ctx: CanvasRenderingContext2D, ch: string, px: number, py: number, cw: number, h: number, small: boolean) {
  const mx = px + cw / 2, my = py + h / 2, o = Math.max(small ? 0.8 : 0.9, cw * (small ? 0.14 : 0.17))
  const L = px, R = px + cw, T = py, B = py + h
  const paths: Record<string, number[][][]> = {
    '═': [[[L, my - o], [R, my - o]], [[L, my + o], [R, my + o]]],
    '║': [[[mx - o, T], [mx - o, B]], [[mx + o, T], [mx + o, B]]],
    '╔': [[[R, my - o], [mx - o, my - o], [mx - o, B]], [[R, my + o], [mx + o, my + o], [mx + o, B]]],
    '╗': [[[L, my - o], [mx + o, my - o], [mx + o, B]], [[L, my + o], [mx - o, my + o], [mx - o, B]]],
    '╚': [[[mx - o, T], [mx - o, my + o], [R, my + o]], [[mx + o, T], [mx + o, my - o], [R, my - o]]],
    '╝': [[[mx + o, T], [mx + o, my + o], [L, my + o]], [[mx - o, T], [mx - o, my - o], [L, my - o]]],
  }
  const alpha = ctx.globalAlpha
  ctx.lineWidth = Math.max(0.6, cw * (small ? 0.08 : 0.1))
  ctx.strokeStyle = ctx.fillStyle
  ctx.globalAlpha = alpha * (small ? 0.55 : 1)
  ctx.beginPath()
  for (const [first, ...rest] of paths[ch]) {
    ctx.moveTo(first[0], first[1])
    for (const p of rest) ctx.lineTo(p[0], p[1])
  }
  ctx.stroke()
  ctx.globalAlpha = alpha
}

export function putCell(ctx: CanvasRenderingContext2D, c: string, x: number, y: number, cw: number, ch: number, small = false) {
  if (isBox(c)) return box(ctx, c, x, y, cw, ch, small)
  ctx.font = artFont(cw)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(c, x + cw / 2, y + ch / 2)
}

/** A finished letter cell: faint ivory backing (keeps the silhouette) plus the character. */
export function settleCell(ctx: CanvasRenderingContext2D, c: string, x: number, y: number, cw: number, ch: number, small = false) {
  if (!isBox(c)) {
    ctx.globalAlpha = cw < 6 ? 0.55 : 0.16
    ctx.fillStyle = IVORY
    ctx.fillRect(x, y, cw + 0.4, ch + 0.4)
    ctx.globalAlpha = 1
  }
  ctx.fillStyle = IVORY
  putCell(ctx, c, x, y, cw, ch, small)
}

/**
 * Small sub-heading cell. The ASCII ramp turns to mush at this size, so letter
 * cells are filled solid; the double-line shadow stays, dimmed.
 */
export function solidCell(ctx: CanvasRenderingContext2D, c: string, x: number, y: number, cw: number, ch: number) {
  ctx.fillStyle = IVORY
  if (!isBox(c)) return ctx.fillRect(x, y, cw, ch)
  ctx.globalAlpha = 0.6
  box(ctx, c, x, y, cw, ch, true)
  ctx.globalAlpha = 1
}
