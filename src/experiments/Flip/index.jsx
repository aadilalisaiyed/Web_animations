import { ArrowRight } from 'lucide-react'
import { useRef, useLayoutEffect } from 'react'
import { mix, clamp } from '../../hooks/motion'
// Both strings share a viewport per slot so interruption never stacks two lines.
const first = 'View work',
  second = 'See more'
export default function Flip({ m, c, w, demo }) {
  const s = useRef({ vals: Array(first.length).fill(0), turn: 0, locked: false }).current
  function roll(v) {
    const old = s.vals,
      from = s.turn
    m.run(c.duration + (old.length - 1) * c.stagger, (t) => {
      s.vals = old.map((a, i) => mix(a, +v, clamp(m.e(t - (v ? i : old.length - i - 1) * c.stagger))))
      s.turn = mix(from, +v, m.e(t))
    })
  }
  useLayoutEffect(() => {
    if (demo) roll(true)
  }, [])
  return (
    <button
      className="cta rolling"
      style={{
        minWidth: Math.min(w * 0.8, c.w),
        height: c.h,
        gap: Math.min(w * 0.08, c.gap),
        paddingInline: Math.min(w * 0.06, c.pad),
        fontSize: Math.min(w * 0.055, c.font),
      }}
      aria-label="View work, see more"
      aria-pressed={s.locked}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') roll(true)
      }}
      onPointerLeave={() => roll(s.locked)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) roll(true)
      }}
      onBlur={() => roll(s.locked)}
      onClick={() => {
        s.locked = !s.locked
        roll(s.locked)
        m.onAction?.()
      }}
    >
      <span aria-hidden="true" className="letters">
        {s.vals.map((p, i) => (
          <span key={i}>
            <span style={{ transform: 'translateY(' + -p * 1.4 + 'em)' }}>
              <b>{first[i]}</b>
              <b>{second[i] || ' '}</b>
            </span>
          </span>
        ))}
      </span>
      <ArrowRight size={22} style={{ transform: 'rotate(' + -s.turn * c.rotation + 'deg)' }} />
    </button>
  )
}
