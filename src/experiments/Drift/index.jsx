import { useRef, useLayoutEffect } from 'react'
import { photo, views, mix } from '../../hooks/motion'
export default function Drift({ m, c, w, h }) {
  const s = useRef({ x: 0, t: 0, start: 1, rate: 1, target: 1 }).current
  const tile = (w * c.w) / 100,
    cycle = (tile + c.gap) * views.length
  useLayoutEffect(() => {
    if (!m.reduced)
      m.run(
        (1000 * cycle) / c.velocity,
        (t, dt) => {
          if (s.drag) return
          s.rate = mix(s.start, s.target, m.e((s.t += dt)))
          s.x += ((s.rate * c.velocity * dt) / 1000) * (c.direction === 'Left' ? 1 : -1)
        },
        undefined,
        c.delay,
        true,
      )
  }, [cycle])
  function set(target) {
    s.target = target
    s.start = s.rate
    s.t = 0
  }
  return (
    <div
      className="cover reel"
      style={{ gap: Math.min(c.gap, h * 0.08) }}
      tabIndex={0}
      role="group"
      aria-label="Photo strip. Drag or use arrow keys."
      onPointerEnter={() => set(c.slow)}
      onPointerLeave={() => set(1)}
      onFocus={() => set(c.slow)}
      onBlur={() => set(1)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        s.drag = true
        s.left = e.clientX
        s.startX = s.x
      }}
      onPointerMove={(e) => {
        if (s.drag && !m.paused) {
          s.x = s.startX + s.left - e.clientX
          m.paint()
        }
      }}
      onLostPointerCapture={() => {
        s.drag = false
        set(1)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          s.x += (tile + c.gap) * (e.key === 'ArrowRight' ? 1 : -1)
          m.paint()
        }
      }}
    >
      {Array.from({ length: c.rows }, (_, row) => (
        <div
          key={row}
          style={{
            height: (h * c.h) / 100 / c.rows,
            display: 'flex',
            gap: c.gap,
            transform:
              'translate3d(' + -((((row ? cycle / 3 - s.x : s.x) % cycle) + cycle) % cycle) + 'px,0,0)',
          }}
        >
          {[...views, ...views, ...views].map(([img, title], i) => (
            <img
              key={i}
              src={photo(img)}
              alt={row || i >= views.length ? '' : title}
              style={{ width: tile }}
              draggable="false"
            />
          ))}
        </div>
      ))}
      <small style={{ fontSize: c.font }}>
        FIG. 01 &nbsp; <i /> &nbsp; STUDIES
      </small>
    </div>
  )
}
