import { useLayoutEffect, useRef } from 'react'
import { photo, views, clamp } from '../../hooks/motion'
export default function Stack({ m, c, w, h, demo }) {
  const port = useRef(null),
    s = useRef({ pos: 0 }).current
  function take() {
    m.stop()
    s.auto = false
  }
  useLayoutEffect(() => {
    if (!s.auto) port.current.scrollTop = h * s.pos
  }, [h])
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      s.auto = true
      m.run(
        c.duration * 3,
        (t) => {
          let step = clamp(Math.floor(t / (c.duration || 1)), 0, 2)
          s.pos = step + clamp(m.e(t - step * c.duration))
          port.current.scrollTop = s.pos * port.current.clientHeight
        },
        () => (s.auto = false),
      )
    }
  }, [])
  const step = Math.min(c.offset, (h * (1 - c.h / 100)) / 3.5)
  return (
    <div
      className="cover runway"
      tabIndex={0}
      aria-label="Stacked stories, scroll or use arrow keys"
      ref={port}
      onWheel={take}
      onPointerDown={take}
      onTouchStart={take}
      onScroll={(e) => {
        if (!s.auto && !m.paused) {
          s.pos = e.currentTarget.scrollTop / e.currentTarget.clientHeight
          m.paint()
        }
      }}
      onKeyDown={(e) => {
        take()
        if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
          e.preventDefault()
          port.current.scrollTop =
            (Math.round(s.pos) + (e.key === 'ArrowDown' ? 1 : -1)) * port.current.clientHeight
        }
      }}
    >
      <div style={{ height: '400%' }}>
        <div className="sticky" style={{ height: h }}>
          {views.slice(0, 4).map(([img, title, desc], i) => {
            const depth = Math.max(0, s.pos - i),
              top = Math.max(6, (h * (1 - c.h / 100) - 3 * step) / 2) + i * step
            return (
              <article
                key={img}
                style={{
                  top,
                  width: c.w + '%',
                  height: c.h + '%',
                  padding: Math.min(c.pad, w * 0.04),
                  transform:
                    'translateY(' +
                    clamp(i - s.pos) * h +
                    'px) scale(' +
                    (1 - depth * c.reduction) +
                    ')',
                }}
              >
                <div>
                  <small>0{i + 1} / 04</small>
                  <div className="display" style={{ fontSize: Math.min(w * 0.07, c.font) }}>
                    {title}
                  </div>
                  <span>{desc}</span>
                </div>
                <img src={photo(img)} alt={title} />
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
