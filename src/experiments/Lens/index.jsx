import { useRef, useLayoutEffect } from 'react'
import { photo, clamp, mix } from '../../hooks/motion'
export default function Lens({ c, m, w, h, demo }) {
  // Both image planes use the same cover box. Scale around the sampled coordinate.
  const d = Math.min(c.diameter, w * 0.82, h * 0.84),
    s = useRef({ p: 0, x: w / 2, y: h / 2 }).current
  function go(x, y, p = 1) {
    const a = s.x,
      b = s.y,
      f = s.p
    s.auto = false
    s.target = p
    if (m.reduced) {
      s.p = p
      s.x = x
      s.y = y
      m.paint()
      return
    }
    const duration = p === 1 && f === 1 ? 0 : c.duration
    if (duration === 0 && p === 1 && f === 1) {
      m.run(
        Math.min(65, c.duration),
        (t) => {
          const u = m.e(t, Math.min(65, c.duration))
          s.x = mix(a, x, u)
          s.y = mix(b, y, u)
        },
        undefined,
        0,
      )
    } else
      m.run(duration, (t) => {
        s.p = clamp(mix(f, p, m.e(t)))
        if (p) {
          s.x = x
          s.y = y
        }
      })
  }
  function move(e) {
    if (m.paused) return
    const r = e.currentTarget.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top
    if (!s.target || s.auto || s.p === 1) go(x, y)
    else {
      s.x = x
      s.y = y
    }
  }
  const hide = () => go(s.x, s.y, 0)
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      s.auto = true
      m.run(c.duration * 2 + 950, (t) => {
        s.x = m.w * (0.26 + 0.48 * clamp(t / (950 + c.duration * 2)))
        s.y = m.h * (0.5 + 0.12 * Math.sin(t / 280))
        s.p = clamp(Math.min(m.e(t), 1 - m.e(t - c.duration - 950)))
      })
    }
  }, [])
  return (
    <div
      className="cover inspector"
      role="group"
      aria-label="Magnify sand. Use arrow keys to pan."
      tabIndex={0}
      onPointerMove={move}
      onPointerEnter={move}
      onPointerLeave={hide}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') hide()
      }}
      onPointerCancel={hide}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) go(w / 2, h / 2)
      }}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === 'Escape') hide()
        if (e.key.startsWith('Arrow')) {
          e.preventDefault()
          go(
            clamp(s.x + (e.key === 'ArrowRight' ? 15 : e.key === 'ArrowLeft' ? -15 : 0), 0, w),
            clamp(s.y + (e.key === 'ArrowDown' ? 15 : e.key === 'ArrowUp' ? -15 : 0), 0, h),
          )
        }
      }}
    >
      <img src={photo('sand')} className="cover" alt="Wind ripples in sand" />
      <div
        className="loupe"
        style={{
          width: d,
          height: d,
          transform: 'translate3d(' + (s.x - d / 2) + 'px,' + (s.y - d / 2) + 'px,0) scale(' + s.p + ')',
          outline: c.thickness + 'px solid ' + c.accent,
        }}
      >
        <img
          src={photo('sand')}
          alt=""
          style={{
            width: w,
            height: h,
            left: d / 2 - s.x,
            top: d / 2 - s.y,
            transformOrigin: s.x + 'px ' + s.y + 'px',
            transform: 'scale(' + c.scale + ')',
          }}
        />
      </div>
      <small style={{ fontSize: c.font }}>+ &nbsp; {c.scale.toFixed(1)}×</small>
    </div>
  )
}
