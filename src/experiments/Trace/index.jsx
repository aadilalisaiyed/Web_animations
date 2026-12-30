import { useLayoutEffect, useRef } from 'react'
import { mix, clamp } from '../../hooks/motion'
const links = ['Index', 'Studio', 'Contact']
export default function Trace({ c, m, w, demo }) {
  const s = useRef({
    active: 0,
    over: -1,
    values: [
      [0, 1],
      [0, 0],
      [0, 0],
    ],
  }).current
  function mark(i, click = false) {
    if (click) {
      s.active = i
      m.onAction?.(links[i])
    }
    s.over = i
    let start = s.values
    const bounds = start.map(([left, right], j) => {
      const active = i === j || s.active === j
      if (left === right && active) left = right = c.style === 'Center' ? 0.5 : 0
      return [
        left,
        right,
        active ? 0 : c.style === 'Center' ? 0.5 : 1,
        active ? 1 : c.style === 'Center' ? 0.5 : 1,
      ]
    })
    m.tween((p) => (s.values = bounds.map(([l, r, x, y]) => [mix(l, x, clamp(p)), mix(r, y, clamp(p))])))
  }
  useLayoutEffect(() => {
    if (demo) mark(1, true)
  }, [])
  return (
    <nav
      className="trace-nav display"
      aria-label="Page"
      style={{
        fontSize: Math.min(w / (m.preset === 'Editorial' ? 11.7 : 14), c.font),
        gap: Math.min(c.gap, w * 0.069),
      }}
    >
      {links.map((text, i) => (
        <button
          key={text}
          onFocus={() => mark(i)}
          onBlur={() => mark(-1)}
          onPointerEnter={() => mark(i)}
          onPointerLeave={() => mark(-1)}
          onClick={() => mark(i, true)}
          aria-pressed={s.active === i}
        >
          <span>
            {text}
            {[0, ...(c.style === 'Double' ? [1] : [])].map((n) => (
              <i
                key={n}
                style={{
                  height: c.thickness,
                  bottom: -(c.offset + n * (c.thickness + 3)),
                  transform:
                    'translateX(' +
                    (n ? -1 : 1) * s.values[i][0] * 100 +
                    '%) scaleX(' +
                    (s.values[i][1] - s.values[i][0]) +
                    ')',
                  transformOrigin: n ? 'right' : 'left',
                }}
              />
            ))}
          </span>
        </button>
      ))}
    </nav>
  )
}
