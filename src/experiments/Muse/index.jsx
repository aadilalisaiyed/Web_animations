import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { mix, clamp, photo, views } from '../../hooks/motion'
const panels = [views[1], views[3], views[2], views[4], views[0]]
export default function Muse({ c, m, w, h, demo }) {
  const s = useRef({ at: 0, vals: [1, 0, 0, 0, 0], a: 1, open: false }).current
  const close = useRef(null),
    buttons = useRef([])
  function pick(i) {
    if (i === s.at || s.open) return
    s.at = i
    const from = s.vals
    m.run(c.duration + c.textDelay, (t) => {
      s.vals = from.map((v, j) => mix(v, Number(i === j), clamp(m.e(t))))
      s.a = clamp(m.e(t - c.textDelay))
    })
  }
  function toggle() {
    s.open = !s.open
    m.paint()
    requestAnimationFrame(() => {
      if (s.open) close.current?.focus()
      else buttons.current[s.at]?.focus()
    })
    if (s.open) m.onAction?.(panels[s.at][1])
  }
  useLayoutEffect(() => {
    if (demo) pick(2)
  }, [])
  const ratio = Math.max(c.share / 100, w < 330 ? 0.52 : 0.42),
    gap = Math.min(c.gap, w * 0.022)
  return (
    <div
      className="cover panels"
      style={{ gap }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && s.open) {
          e.stopPropagation()
          toggle()
        }
      }}
    >
      {panels.map(([img, title, desc], j) => {
        let active = j === s.at
        return (
          <button
            key={title}
            ref={(el) => (buttons.current[j] = el)}
            style={{ width: (w - gap * 4) * mix((1 - ratio) / 4, ratio, s.vals[j]) }}
            aria-pressed={active}
            aria-label={(active ? 'Open ' : 'Select ') + title}
            onFocus={(e) => {
              if (e.target.matches(':focus-visible')) pick(j)
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') pick(j)
            }}
            onClick={() => (active ? toggle() : pick(j))}
          >
            <img src={photo(img)} alt="" className="cover" />
            <span className="cover shade" />
            {active ? (
              <span
                className="caption"
                style={{
                  padding: Math.min(c.pad, w * 0.043),
                  width: (w - 4 * gap) * ratio,
                  transform: 'translateY(' + (1 - s.a) * c.distance + 'px)',
                  opacity: s.a,
                }}
              >
                <span className="display" style={{ fontSize: Math.min(c.font, w * 0.08) }}>
                  {title}
                </span>
                <span>{desc}</span>
                <ArrowUpRight size={25} />
              </span>
            ) : (
              <small>0{j + 1}</small>
            )}
          </button>
        )
      })}
      {s.open && (
        <button className="cover story" ref={close} aria-label="Close story" onClick={toggle}>
          <img className="cover" src={photo(panels[s.at][0])} alt="" />
          <span className="cover shade" />
          <span className="display">{panels[s.at][1]}</span>
          <X />
        </button>
      )}
    </div>
  )
}
