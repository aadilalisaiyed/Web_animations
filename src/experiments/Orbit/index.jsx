import { useId, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { clamp, mix } from '../../hooks/motion'
export default function Orbit({ m, c, w, h }) {
  const path = useId(),
    r = c.radius
  const s = useRef({ angle: 0, rate: 1, target: 1, start: 1, t: 0, dir: 1, p: 0 }).current
  useLayoutEffect(() => {
    if (!m.reduced)
      m.run(
        c.period * 1000,
        (t, dt) => {
          const p = m.e((s.t += dt))
          s.rate = mix(s.start, s.target, p)
          s.p = clamp(mix(s.initial || 0, s.over ? 1 : 0, p))
          s.angle = (s.angle + (dt * 360 * s.rate * s.dir) / (c.period * 1000)) % 360
        },
        undefined,
        c.delay,
        true,
      )
  }, [])
  const over = (v) => {
    s.over = v
    s.initial = s.p
    s.start = s.rate
    s.target = v ? c.boost : 1
    s.t = 0
  }
  let size = Math.min(2 * (r + c.font + 6), h * 0.8, w * 0.84),
    length = 2 * Math.PI * r
  const label = c.wording || '•'
  return (
    <button
      className="seal"
      style={{ width: size, height: size }}
      aria-label={label + ' Reverse rotation'}
      aria-pressed={s.dir === -1}
      onPointerEnter={() => over(true)}
      onPointerLeave={() => over(false)}
      onFocus={() => over(true)}
      onBlur={() => over(false)}
      onClick={() => {
        s.dir *= -1
        m.paint()
        m.onAction?.()
      }}
    >
      <svg
        viewBox={[-r - c.font, -r - c.font, 2 * (r + c.font), 2 * (r + c.font)].join(' ')}
        style={{ transform: 'rotate(' + s.angle + 'deg)' }}
      >
        <defs>
          <path id={path} d={`M 0 -${r} A ${r} ${r} 0 1 1 0 ${r} A ${r} ${r} 0 1 1 0 -${r}`} />
        </defs>
        <text fill={c.fg} fontSize={c.font} letterSpacing={2} xmlSpace="preserve">
          <textPath href={'#' + path} textLength={length - 3} lengthAdjust="spacingAndGlyphs">
            {label}
          </textPath>
        </text>
      </svg>
      <ArrowUpRight
        className="seal-arrow"
        color={c.accent}
        style={{ transform: 'rotate(' + s.p * c.rotation + 'deg)' }}
        strokeWidth={1.25}
      />
    </button>
  )
}
