import { useLayoutEffect, useRef } from 'react'
import { clamp, photo } from '../../hooks/motion'
const lines = ['The art of', 'slowing down.']
export default function Rise({ m, c, demo, w, h, entered }) {
  const s = useRef({ time: Infinity }).current
  let i = 0
  const content = lines.map((line, j) => {
    const parts = c.split === 'Line' ? [line] : c.split === 'Word' ? line.split(' ') : Array.from(line)
    return (
      <span className="phrase" key={line}>
        {parts.map((part, k) => {
          const p = m.e(s.time - i++ * c.stagger),
            rest = 1 - p
          return (
            <span
              key={k}
              style={{
                opacity: clamp(p),
                filter: rest > 0 ? 'blur(' + rest * c.blur + 'px)' : 'none',
                transform: 'translateY(' + rest * c.distance + 'px)',
              }}
            >
              {part}
              {c.split === 'Word' && k < parts.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </span>
    )
  })
  const start = () => m.run(c.duration + (i - 1) * c.stagger, (t) => (s.time = t))
  useLayoutEffect(() => {
    if (c.trigger === 'Scroll' || demo) start()
  }, [entered])
  return (
    <button
      className="cover rise-story"
      aria-label="The art of slowing down. Replay reveal"
      onClick={start}
    >
      <img className="cover" src={photo('mist')} alt="" />
      <span className="cover tint" />
      <span
        role="heading"
        aria-level="2"
        className="display"
        style={{ fontSize: Math.min(w * 0.145, h * 0.248, c.font * Math.min(1.85, w / 392)) }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke={c.accent} aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d={'M14 11 V' + (i % 2 ? 4 : 0)}
              transform={'rotate(' + i * 22.5 + ' 14 14)'}
            />
          ))}
        </svg>
        {content}
      </span>
    </button>
  )
}
