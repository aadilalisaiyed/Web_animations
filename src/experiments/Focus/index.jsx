import { useRef, useLayoutEffect } from 'react'
import { Box, Layers, Waypoints } from 'lucide-react'
import { mix, clamp } from '../../hooks/motion'
const blocks = [
  ['Form', Box],
  ['Depth', Layers],
  ['Logic', Waypoints],
]
export default function Focus({ c, m, w, h, demo }) {
  const s = useRef({ i: -1, at: -1, values: [0, 0, 0], points: blocks.map(() => [0.5, 0.5]) }).current
  function track(i, x = 0.5, y = 0.5) {
    if (i !== -1) s.points[i] = [clamp(x), clamp(y)]
    if (s.i === i && !s.demo) {
      m.paint()
      return
    }
    s.demo = false
    s.i = i
    const from = s.values
    m.tween((p) => (s.values = from.map((a, j) => mix(a, Number(j === i), clamp(p)))))
  }
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      s.demo = true
      m.run(1200 + c.duration, (t) => {
        const pos = clamp(t / 1200) * 3
        s.values = blocks.map(
          (_, i) => Math.max(0, 1 - Math.abs(pos - i - 0.5) * 1.45) * (1 - m.e(t - 1200)),
        )
        s.points = blocks.map((_, i) => [clamp(pos - i), 0.5 + 0.25 * Math.sin(t / 200)])
      })
    }
  }, [])
  return (
    <div
      className="lit-cards"
      style={{ width: c.w + '%', height: c.h + '%', gap: Math.min(w * 0.04, c.gap) }}
    >
      {blocks.map(([label, Icon], i) => {
        const [x, y] = s.points[i],
          p = s.values[i],
          r = m.reduced ? 0 : c.rotation * p
        const light =
          'radial-gradient(' +
          c.radius +
          'px circle at ' +
          x * 100 +
          '% ' +
          y * 100 +
          '%, ' +
          c.accent +
          ', transparent 80%)'
        return (
          <button
            key={label}
            onPointerMove={(e) => {
              const a = e.currentTarget.getBoundingClientRect()
              track(i, (e.clientX - a.left) / a.width, (e.clientY - a.top) / a.height)
            }}
            onPointerLeave={() => track(-1)}
            onPointerCancel={() => track(-1)}
            onFocus={() => track(i)}
            onBlur={() => track(-1)}
            aria-pressed={s.at === i}
            onClick={() => {
              s.at = i
              track(i)
              m.paint()
              m.onAction?.(label)
            }}
          >
            <span
              className="lit"
              style={{
                transform: 'rotateX(' + (1 - 2 * y) * r + 'deg) rotateY(' + (x * 2 - 1) * r + 'deg)',
              }}
            >
              <span className="cover" style={{ background: light, opacity: clamp(c.intensity * p) }} />
              <span className="inner" style={{ padding: Math.min(w * 0.033, c.pad) }}>
                <span className="cover" style={{ background: light, opacity: 0.18 * c.intensity * p }} />
                <Icon strokeWidth={1.3} size={Math.min(28, w * 0.06)} />
                <span style={{ fontSize: Math.min(c.font, w * 0.047) }}>
                  <small>0{i + 1}</small>
                  {label}
                </span>
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
