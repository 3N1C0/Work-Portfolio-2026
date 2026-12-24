'use client'

import { useEffect, useRef, useState } from 'react'
import { HEADER_ART } from '@/lib/headerArt'
import { ART_ASPECT, artFont, isBox, putCell, settleCell, IVORY } from '@/lib/textArt'

const BG = '#171717'
const WHITE = '#ffffff'
const GREY = '#a9a9b4'
const RAIN_GLYPHS = '#@%&*+=-:.|QovzxsO'
const BUILD = 3.6, JITTER = 0.4, FALL = 0.45 // seconds
const END = BUILD + JITTER + FALL

const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

type Block = { a: string[]; x: number; y: number; cw: number; ch: number; w: number; h: number }
type Cell = { c: string; bi: number; r: number; i: number; x: number; y: number; cw: number; ch: number; start: number; land: number; tail: boolean }

/** Full-screen header: ASCII rain that builds the name layer by layer, bottom up. */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const replayRef = useRef<() => void>(() => {})
  const [still, setStill] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    const cv = canvasRef.current
    const g = cv?.getContext('2d')
    const layer = document.createElement('canvas')
    const lg = layer.getContext('2d')
    if (!hero || !cv || !g || !lg) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let W = 0, H = 0, DPR = 1, next = 0, elapsed = 0, raf = 0
    let last: number | null = null
    let visible = true
    let blocks: Block[] = []
    let cells: Cell[] = []
    let rain = { rw: 14, rh: 21, cols: [] as { i: number; v: number; len: number; phase: number; gap: number }[] }

    const layout = () => {
      W = hero.clientWidth
      H = hero.clientHeight
      DPR = Math.min(window.devicePixelRatio || 1, 3)
      cv.width = layer.width = W * DPR
      cv.height = layer.height = H * DPR
      lg.setTransform(DPR, 0, 0, DPR, 0, 0)
      const narrow = W < 760
      const art = HEADER_ART[narrow ? 'narrow' : 'wide']
      const cols = (a: string[]) => Math.max(...a.map((r) => r.length))
      const margin = Math.max(16, Math.min(W * 0.05, 88))
      const SMALL = 0.68, GAP = narrow ? 0.6 : 1.4, GAP2 = narrow ? 2 : 3, SGAP = 0.8
      const bigCols = Math.max(cols(art[0]), cols(art[1]))
      const subCols = Math.max(cols(art[2]), cols(art[3]))
      const subRows = art[2].length + SGAP + art[3].length
      const rows = art[0].length + art[1].length + GAP + GAP2 + subRows * SMALL
      const cw = Math.min((W - 2 * margin) / bigCols, (H - 120) / (rows * ART_ASPECT))
      const sw = Math.min(cw * SMALL, ((W - 2 * margin) * (narrow ? 0.9 : 1)) / subCols)
      const ch = cw * ART_ASPECT, sh = sw * ART_ASPECT
      const total = (art[0].length + art[1].length + GAP + GAP2) * ch + subRows * sh
      let y = Math.max(16, (H - total) * 0.46)
      const mk = (a: string[], x: number, top: number, w: number, h: number): Block =>
        ({ a, x, y: top, cw: w, ch: h, w: cols(a) * w, h: a.length * h })
      // name on the left, title on the right
      const b0 = mk(art[0], margin, y, cw, ch); y += b0.h + GAP * ch
      const b1 = mk(art[1], margin, y, cw, ch); y += b1.h + GAP2 * ch
      const b2 = mk(art[2], W - margin - cols(art[2]) * sw, y, sw, sh); y += b2.h + SGAP * sh
      const b3 = mk(art[3], W - margin - cols(art[3]) * sw, y, sw, sh)
      blocks = [b0, b1, b2, b3]

      const top = b0.y, bottom = b3.y + b3.h
      cells = []
      blocks.forEach((b, bi) =>
        b.a.forEach((line, r) =>
          Array.from(line).forEach((c, i) => {
            if (c === ' ') return
            const x = b.x + i * b.cw, yy = b.y + r * b.ch
            const start = ((bottom - yy - b.ch) / (bottom - top)) * BUILD + hash(i + bi * 997, r) * JITTER
            cells.push({ c, bi, r, i, x, y: yy, cw: b.cw, ch: b.ch, start, land: start + FALL, tail: hash(r + 31, i + bi * 53) < (narrow ? 0.3 : 0.14) })
          })
        )
      )
      cells.sort((p, q) => p.land - q.land)
      next = 0

      const rw = narrow ? 11 : 14, rh = narrow ? 17 : 21
      rain = { rw, rh, cols: [] }
      for (let i = 0; i < Math.ceil(W / rw); i++)
        if (hash(i, 1) < (narrow ? 0.4 : 0.45))
          rain.cols.push({ i, v: 4 + hash(i, 2) * 8, len: 4 + ((hash(i, 3) * 9) | 0), phase: hash(i, 4) * 200, gap: 8 + hash(i, 5) * 30 })
    }

    const drawRain = (t: number) => {
      const calm = 1 - 0.55 * Math.min(1, Math.max(0, (t - END) / 1.5))
      const { rw, rh } = rain, rows = Math.ceil(H / rh), pad = rw * 1.5
      g.font = artFont(rw * 0.43)
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      for (const c of rain.cols) {
        const span = rows + c.len + c.gap, head = Math.floor((t * c.v + c.phase) % span)
        const x = c.i * rw
        for (let k = 0; k < c.len; k++) {
          const r = head - k
          if (r < 0 || r >= rows) continue
          const y = r * rh
          const behind = blocks.some((b) => x + rw > b.x - pad && x < b.x + b.w + pad && y + rh > b.y - pad && y < b.y + b.h + pad)
          g.globalAlpha = (k === 0 ? 0.75 : 0.38 * (1 - k / c.len)) * calm * (behind ? 0.16 : 1)
          g.fillStyle = k === 0 ? WHITE : GREY
          g.fillText(RAIN_GLYPHS[(hash(c.i, r) * RAIN_GLYPHS.length) | 0], x + rw / 2, y + rh / 2)
        }
      }
      g.globalAlpha = 1
    }

    const render = (t: number) => {
      g.setTransform(DPR, 0, 0, DPR, 0, 0)
      g.fillStyle = BG
      g.fillRect(0, 0, W, H)
      drawRain(t)
      while (next < cells.length && cells[next].land + 0.18 <= t) {
        const d = cells[next++]
        settleCell(lg, d.c, d.x, d.y, d.cw, d.ch, d.bi >= 2)
      }
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.drawImage(layer, 0, 0)
      g.setTransform(DPR, 0, 0, DPR, 0, 0)
      for (let n = next; n < cells.length; n++) {
        const d = cells[n]
        if (t < d.start) continue
        const small = d.bi >= 2
        if (t >= d.land) {
          g.fillStyle = WHITE // short landing flash
          putCell(g, d.c, d.x, d.y, d.cw, d.ch, small)
          continue
        }
        if (!d.tail) continue
        const p = (t - d.start) / FALL, y = d.y - 6 * d.ch * (1 - p)
        const glyph = (k: number) => RAIN_GLYPHS[(hash(d.i + k, d.r + Math.floor(y / d.ch)) * RAIN_GLYPHS.length) | 0]
        const fade = Math.min(1, p * 3)
        g.globalAlpha = 0.85 * fade
        g.fillStyle = WHITE
        putCell(g, isBox(d.c) ? '|' : glyph(0), d.x, y, d.cw, d.ch)
        g.fillStyle = GREY
        for (let k = 1; k <= 2; k++) {
          g.globalAlpha = (0.4 - 0.14 * k) * fade
          putCell(g, glyph(k), d.x, y - k * d.ch, d.cw, d.ch)
        }
        g.globalAlpha = 1
      }
    }

    const frame = (now: number) => {
      raf = 0
      if (last !== null) elapsed += Math.min(0.25, (now - last) / 1000)
      last = now
      render(elapsed)
      schedule()
    }
    // the clock only runs while the header is on screen
    const schedule = () => {
      if (!raf && visible && !motion.matches) raf = requestAnimationFrame(frame)
    }
    const pause = () => {
      cancelAnimationFrame(raf)
      raf = 0
      last = null
    }
    const paint = () => render(motion.matches ? END + 10 : elapsed)
    const onMotion = () => {
      setStill(motion.matches)
      pause()
      paint()
      schedule()
    }

    replayRef.current = () => {
      elapsed = 0
      last = null
      next = 0
      lg.clearRect(0, 0, W, H)
    }

    const ro = new ResizeObserver(() => {
      if (hero.clientWidth === W && hero.clientHeight === H) return
      layout()
      paint()
    })
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) schedule()
      else pause()
    })
    layout()
    onMotion()
    ro.observe(hero)
    io.observe(hero)
    motion.addEventListener('change', onMotion)

    return () => {
      pause()
      ro.disconnect()
      io.disconnect()
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  return (
    <header ref={heroRef} id="top" className="hero" style={{ color: IVORY }}>
      <h1 className="sr-only">Elias Nicolas, Mechanical Engineer</h1>
      <canvas ref={canvasRef} aria-hidden="true" />
      {!still && (
        <button type="button" className="replay" onClick={() => replayRef.current()}>
          ↻ replay
        </button>
      )}
    </header>
  )
}
