'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ART_ASPECT, compose, lit, settleCell, solidCell } from '@/lib/textArt'

interface TextArtProps {
  /** A-Z, 0-9 and & - . , / ( ) : . "\n" forces a line break. */
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div'
  /** Largest width of one art column, in CSS px. */
  size?: number
  /** Small solid-filled lettering for sub-headings. */
  sub?: boolean
  className?: string
}

const SUB_SIZE = 3.5

/** Below this column width, multi-word text wraps onto more lines. */
const MIN_CELL = 5.5

export default function TextArt({ text, as: Tag = 'h2', sub = false, size = sub ? SUB_SIZE : 9, className = '' }: TextArtProps) {
  const wrapRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [width, setWidth] = useState(0)

  // measure the room offered by the parent of the heading
  useEffect(() => {
    // the heading may shrink to fit its art, so measure the element around it
    const host = wrapRef.current?.parentElement?.parentElement
    if (!host) return
    const measure = () => {
      const s = getComputedStyle(host)
      setWidth(host.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight))
    }
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    measure()
    return () => ro.disconnect()
  }, [])

  const { lines, cols } = useMemo(() => {
    const room = width ? Math.floor(width / Math.min(MIN_CELL, size)) : Infinity
    const lines: string[] = []
    for (const forced of text.split('\n')) {
      let current = ''
      // keep an ampersand with the word after it
      for (const word of forced.replace(/& /g, '&\u00a0').split(' ')) {
        const next = current ? `${current} ${word}` : word
        if (current && compose(next.replace(/\u00a0/g, ' '))[0].length > room) {
          lines.push(current)
          current = word
        } else current = next
      }
      lines.push(current)
    }
    const arts = lines.map((l) => lit(compose(l.replace(/\u00a0/g, ' '))))
    return { lines: arts, cols: Math.max(1, ...arts.map((a) => a[0].length)) }
  }, [text, size, width])

  let cell = width ? Math.min(size, width / cols) : size
  let ch = cell * ART_ASPECT
  // sub-headings sit on whole device pixels so their edges stay sharp
  if (sub && width) {
    const dpr = window.devicePixelRatio || 1
    cell = Math.max(1, Math.floor(cell * dpr)) / dpr
    ch = Math.round(cell * ART_ASPECT * dpr) / dpr
  }
  const w = cols * cell
  const h = lines.length * 6 * ch

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.ceil(w * dpr)
    canvas.height = Math.ceil(h * dpr)
    ctx.scale(dpr, dpr)
    lines.forEach((art, li) =>
      art.forEach((row, r) =>
        Array.from(row).forEach((c, i) => {
          if (c === ' ') return
          if (sub) solidCell(ctx, c, i * cell, (li * 6 + r) * ch, cell, ch)
          else settleCell(ctx, c, i * cell, (li * 6 + r) * ch, cell, ch, cell < 9)
        })
      )
    )
  }, [lines, cell, ch, w, h, sub])

  return (
    <Tag className={`text-art ${className}`}>
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      <span ref={wrapRef} aria-hidden="true" style={{ display: 'block', maxWidth: '100%' }}>
        <canvas ref={canvasRef} style={{ display: 'block', width: w, maxWidth: '100%', height: 'auto', aspectRatio: `${w} / ${h}` }} />
      </span>
    </Tag>
  )
}
