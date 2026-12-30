import { useId, useLayoutEffect, useRef } from 'react'
import { House, Compass, Layers, Bookmark, UserRound } from 'lucide-react'
import { clamp, mix, photo } from '../../hooks/motion'
const tabs = [
  ['Home', House],
  ['Explore', Compass],
  ['Layers', Layers],
  ['Saved', Bookmark],
  ['Profile', UserRound],
]
export default function Flow({ c, m, w, h, demo }) {
  const uid = useId(),
    group = useRef(null)
  const s = useRef({ at: 0, x: 0, tail: 0, slots: [1, 0, 0, 0, 0] }).current
  const W = Math.min(w * 0.86, c.w),
    H = Math.min(h * 0.5, c.h, Math.max(45, W * 0.205)),
    pad = Math.min(c.pad, H * 0.23)
  const labels = W > 265,
    wide = labels ? 1.05 : 0,
    u = (W - 2 * pad) / (5 + wide),
    height = H - 2 * pad
  function select(i) {
    const from = { ...s }
    s.at = i
    m.run(
      c.duration,
      (t) => {
        let p = m.e(t),
          morph = clamp(p)
        s.x = mix(from.x, i, p)
        s.tail = mix(from.tail, i, m.e(t - 0.23 * c.duration, c.duration * 0.77))
        s.slots = from.slots.map((val, j) => mix(val, Number(i === j), morph))
      },
      () => m.onAction?.(tabs[i][0]),
    )
  }
  useLayoutEffect(() => {
    if (demo) select(2)
  }, [])
  // Adjacent stop centers are one unit apart even when the active slot grows.
  let x = (s.x + (1 + wide) / 2) * u,
    b = (s.tail + (1 + wide) / 2) * u
  const dist = Math.abs(x - b),
    width = u * (1 + wide)
  const radius = Math.min(height / 2, c.r)
  return (
    <>
      <img className="cover sky" src={photo('sky2')} alt="" />
      <div
        className="dock"
        ref={group}
        role="group"
        aria-label="Navigation"
        style={{ width: W, height: H, padding: pad, borderRadius: c.r }}
      >
        <svg
          style={{
            position: 'absolute',
            left: pad,
            top: pad,
            overflow: 'visible',
            pointerEvents: 'none',
          }}
          width={W - 2 * pad}
          height={height}
        >
          <defs>
            <filter
              id={uid}
              x="-12%"
              y="-25%"
              width="124%"
              height="150%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation={Math.min(c.blur, height * 0.22, dist * 1.5)} />
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
            </filter>
          </defs>
          <g fill={c.accent} filter={dist > 0.1 ? 'url(#' + uid + ')' : undefined}>
            {dist > 0.1 && (
              <>
                <rect
                  x={b - width * 0.37}
                  y={height * 0.11}
                  width={width * 0.74}
                  height={height * 0.78}
                  rx={radius}
                />
                <ellipse
                  cx={(x + b) / 2}
                  cy={height / 2}
                  rx={dist / 2 + 6}
                  ry={height * 0.24 * c.intensity}
                />
              </>
            )}
            <rect x={x - width / 2} width={width} height={height} rx={radius} />
          </g>
        </svg>
        {tabs.map(([label, Icon], j) => (
          <button
            key={label}
            aria-label={label}
            aria-pressed={s.at === j}
            style={{
              width: u * (1 + wide * s.slots[j]),
              fontSize: Math.min(c.font, u * 0.28),
              color:
                Math.abs(
                  (j + 0.5 + wide * (s.slots.slice(0, j).reduce((a, b) => a + b, 0) + s.slots[j] / 2)) *
                    u -
                    (x + b) / 2,
                ) <
                (dist + width) * 0.46
                  ? c.bg
                  : c.fg,
            }}
            onClick={() => select(j)}
            onKeyDown={(e) => {
              if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
              e.preventDefault()
              let n = (j + (e.key === 'ArrowRight' ? 1 : 4)) % 5
              group.current.querySelectorAll('button')[n].focus()
              select(n)
            }}
          >
            <Icon size={Math.min(21, u * 0.48)} strokeWidth={1.85} />
            {labels && (
              <span style={{ width: wide * u * s.slots[j], opacity: s.slots[j] ** 3 }}>{label}</span>
            )}
          </button>
        ))}
      </div>
    </>
  )
}
