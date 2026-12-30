import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'
import { useRef, useLayoutEffect } from 'react'
import { clamp, views, photo } from '../../hooks/motion'
export default function Glide({ c, m, demo, w }) {
  const s = useRef({ index: 0, prev: 2, p: 1, q: 1, zoom: 0, hold: false }).current
  const interval = Math.max(c.interval, c.duration + c.textDelay)
  function cycle(step = 1, first = false, manual = false) {
    if (!first) {
      s.prev = s.index
      s.oldZoom = s.zoom
      s.index = (s.index + step + 3) % 3
    }
    m.hold = false
    s.manual = manual || !first
    m.run(
      interval,
      (t, dt, u) => {
        s.zoom = m.reduced ? 0 : u
        s.p = first ? 1 : clamp(m.e(t))
        const split = Math.min(c.textDelay, c.duration * 0.4)
        s.out = first ? 0 : 1 - clamp(m.e(t, split))
        s.q = first ? 1 : clamp(m.e(t - c.textDelay))
        if (t >= c.duration + c.textDelay) {
          s.manual = false
          m.hold = s.hold || s.local
        }
      },
      () => {
        if (m.loop && !m.reduced) cycle()
      },
      first ? 0 : c.delay,
    )
  }
  function hold(key, val) {
    s[key] = val
    s.hold = !!(s.hover || s.focus)
    m.hold = !s.manual && (s.hold || s.local)
    m.paint()
    m.wake()
  }
  useLayoutEffect(() => {
    if (!m.reduced || demo) cycle(1, !demo)
  }, [])
  const v = views[s.index]
  return (
    <div
      className="cover slider"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') hold('hover', true)
      }}
      onPointerLeave={() => hold('hover', false)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) hold('focus', true)
      }}
      onBlur={() => hold('focus', false)}
      onPointerDown={(e) => {
        s.start = e.clientX
        if (!e.target.closest('button')) e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerUp={(e) => {
        let dx = e.clientX - s.start
        if (Math.abs(dx) > 35) cycle(dx < 0 ? 1 : -1, false, true)
      }}
    >
      {s.p < 1 && (
        <img
          className="cover"
          src={photo(views[s.prev][0])}
          alt=""
          style={{ transform: 'scale(' + (1 + (c.scale - 1) * (s.oldZoom ?? 1)) + ')' }}
        />
      )}
      <img
        className="cover"
        src={photo(v[0])}
        alt={v[1]}
        style={{ opacity: s.p, transform: 'scale(' + (1 + (c.scale - 1) * s.zoom) + ')' }}
      />
      <div className="cover shade" />
      <div className="slide-info" style={{ padding: Math.min(c.pad, w * 0.08) }}>
        <div
          style={{
            opacity: s.out > 0 ? s.out : s.q,
            transform:
              'translateY(' +
              (s.out > 0 ? -1 : 1) * c.distance * (1 - (s.out > 0 ? s.out : s.q)) +
              'px)',
          }}
        >
          <small>0{(s.out > 0 ? s.prev : s.index) + 1} / 03</small>
          <div className="display">{s.out > 0 ? views[s.prev][1] : v[1]}</div>
          <span>{s.out > 0 ? views[s.prev][2] : v[2]}</span>
        </div>
        <div className="arrows">
          <button
            aria-label={s.local ? 'Resume slides' : 'Pause slides'}
            onClick={() => hold('local', !s.local)}
          >
            {s.local ? <Play /> : <Pause />}
          </button>
          <button aria-label="Previous slide" onClick={() => cycle(-1, false, true)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next slide" onClick={() => cycle(1, false, true)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="progress" style={{ transform: 'scaleX(' + s.zoom + ')' }} />
    </div>
  )
}
