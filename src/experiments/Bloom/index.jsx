import { Plus, Camera, Heart, Mail, Feather, Music2 } from 'lucide-react'
import { useRef, useLayoutEffect } from 'react'
import { clamp, mix } from '../../hooks/motion'
const actions = [
  ['Camera', Camera],
  ['Love', Heart],
  ['Message', Mail],
  ['Write', Feather],
  ['Audio', Music2],
]
export default function Bloom({ c, m, w, h, demo }) {
  const hub = useRef(null),
    s = useRef({ open: false, vals: [0, 0, 0, 0, 0], p: 0 }).current
  const limit = Math.min(h, w),
    sat = Math.min(44, limit * 0.164),
    r = Math.min(c.radius, (limit - sat) * 0.435)
  function toggle() {
    const open = (s.open = !s.open),
      from = s.vals,
      start = s.p
    if (open) s.label = ''
    m.run(c.duration + 4 * c.stagger, (t) => {
      s.p = mix(start, +open, m.e(t))
      s.vals = from.map((v, i) => clamp(mix(v, +open, m.e(t - (open ? i : 4 - i) * c.stagger)), 0, 1.1))
    })
  }
  useLayoutEffect(() => {
    if (demo) toggle()
  }, [])
  return (
    <div
      className="cover radial"
      onKeyDown={(e) => {
        if (s.open && e.key === 'Escape') {
          e.stopPropagation()
          toggle()
          hub.current.focus()
        }
      }}
    >
      <button
        className="hub"
        ref={hub}
        aria-label="Toggle actions"
        aria-expanded={s.open}
        style={{
          width: Math.min(c.w, limit * 0.25),
          height: Math.min(c.h, limit * 0.25),
          borderRadius: c.r,
        }}
        onClick={toggle}
      >
        <Plus size={28} style={{ transform: 'rotate(' + s.p * c.rotation + 'deg)' }} />
      </button>
      {actions.map(([label, Icon], i) => {
        let angle = (i * 2 * Math.PI) / 5,
          p = s.vals[i]
        return (
          <button
            key={label}
            disabled={!s.open}
            title={label}
            aria-label={label}
            style={{
              width: sat,
              height: sat,
              opacity: clamp(p * 2),
              transform:
                'translate(' +
                r * p * Math.sin(angle) +
                'px,' +
                -r * p * Math.cos(angle) +
                'px) scale(' +
                clamp(p, 0.35, 1.06) +
                ')',
            }}
            onClick={() => {
              s.label = label
              toggle()
              hub.current.focus()
              m.onAction?.(label)
            }}
          >
            <Icon size={sat * 0.45} />
          </button>
        )
      })}
      {s.label && (
        <span
          role="status"
          style={{
            top: 'calc(50% + ' + (Math.min(c.h, limit * 0.25) / 2 + 14) + 'px)',
            color: m.preset === 'Minimal' ? c.accent : c.fg,
          }}
        >
          {s.label} selected
        </span>
      )}
    </div>
  )
}
