import { memo, useRef, useLayoutEffect } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { clamp, mix } from '../../hooks/motion'
const Contours = memo(function Contours() {
  return (
    <svg className="cover contours" viewBox="0 0 440 300" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <path
          key={i}
          d={`M -30 ${-68 + i * 5.6} C ${110 + i * 3} ${34 - i * 0.4} ${140 - i * 2} ${4 + i * 2.1} ${295 + i * 2.3} -30 M -60 ${257 + i * 4.1} C ${125 + i * 4.6} ${112 + i * 5.2} ${210 + i * 3.2} ${402 - i * 6} 480 ${72 + i * 4.1}`}
          stroke="var(--accent)"
          strokeWidth=".75"
          opacity={0.17 + 0.55 * Math.sin((i / 42) * Math.PI) ** 2}
          fill="none"
        />
      ))}
    </svg>
  )
})
export default function Pull({ c, m, w, h, demo }) {
  const s = useRef({ x: 0, y: 0, ok: false }).current
  function tend(x, y, back = false) {
    if (m.reduced || m.paused) return
    let a = s.x,
      b = s.y
    m.run(
      back ? c.duration : Math.min(115, c.duration),
      (t) => {
        let p = back ? m.e(t) : 1 - (1 - clamp(t / Math.min(115, c.duration || 1))) ** 3
        s.x = mix(a, x, p)
        s.y = mix(b, y, p)
      },
      undefined,
      back ? c.delay : 0,
    )
    if (!c.duration) {
      s.x = x
      s.y = y
    }
  }
  function move(e) {
    let r = e.currentTarget.getBoundingClientRect(),
      x = e.clientX - r.left - w / 2,
      y = e.clientY - r.top - h / 2
    let d = Math.hypot(x, y),
      a = d / c.attraction
    if (a >= 1) {
      if (!s.away) tend(0, 0, true)
      s.away = true
      return
    }
    s.away = false
    let f = Math.min(1, (1 - a) * 3.5) / Math.max(d, c.attraction * 0.52)
    tend(x * f, y * f)
  }
  useLayoutEffect(() => {
    if (demo && !m.reduced) {
      m.run(c.duration + 380, (t) => {
        let p = t < 380 ? Math.sin(clamp(t / 380) * Math.PI * 0.5) : 1 - m.e(t - 380)
        s.x = 0.95 * p
        s.y = -0.42 * p
      })
    }
  }, [])
  const shift = (v) => 'translate3d(' + s.x * v + 'px,' + s.y * v + 'px,0)'
  return (
    <div
      className="cover magnetic"
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={() => {
        s.away = true
        tend(0, 0, true)
      }}
      onPointerCancel={() => tend(0, 0, true)}
    >
      <Contours />
      <button
        className="cta"
        style={{
          transform: shift(c.distance),
          height: Math.min(h * 0.5, c.h),
          minWidth: Math.min(w * 0.78, c.w),
          paddingInline: Math.min(w * 0.07, c.pad),
          gap: Math.min(w * 0.092, c.gap),
        }}
        onClick={() => {
          s.ok = !s.ok
          m.paint()
          m.onAction?.()
        }}
        aria-pressed={s.ok}
      >
        <span style={{ transform: shift(c.textTravel) }}>{s.ok ? 'Thank you' : 'Get in touch'}</span>
        <span style={{ transform: shift(c.textTravel * 1.5) }}>
          {s.ok ? <Check size={21} /> : <ArrowUpRight strokeWidth={2} size={22} />}
        </span>
      </button>
    </div>
  )
}
