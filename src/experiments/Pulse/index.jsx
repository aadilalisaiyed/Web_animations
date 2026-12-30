import { useRef, useLayoutEffect } from 'react'
import { mix, clamp } from '../../hooks/motion'
const states = ['Available', 'Busy', 'Away', 'Offline']
export default function Pulse({ c, m, demo }) {
  const s = useRef({ i: states.indexOf(c.status), p: 0 }).current
  const color = [c.accent, '#ec614f', '#d88d21', '#8b929a'][s.i]
  function begin() {
    m.stop()
    s.p = 0
    if (!m.reduced && s.i !== 3)
      m.run(c.duration, (t) => (s.p = t < 0 ? 1 : clamp(m.e(t))), undefined, c.delay, true)
    m.paint()
  }
  useLayoutEffect(begin, [])
  return (
    <button
      className="status-badge"
      style={{ gap: c.gap, paddingInline: c.pad }}
      onClick={() => {
        s.i = (s.i + 1) % 4
        begin()
        m.onAction?.(states[s.i])
      }}
    >
      <span style={{ background: color }}>
        {s.i !== 3 && !m.reduced && (
          <i
            style={{
              background: color,
              opacity: c.opacity * (1 - s.p),
              transform: 'scale(' + mix(1, c.scale, s.p) + ')',
            }}
          />
        )}
      </span>
      <span aria-live="polite">
        {states[s.i]}
        {c.support && <small>{c.support}</small>}
      </span>
    </button>
  )
}
