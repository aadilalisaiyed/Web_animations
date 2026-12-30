import { useLayoutEffect, useReducer, useState } from 'react'
export const clamp = (t, min = 0, max = 1) => Math.max(min, Math.min(max, t))
export const mix = (a, b, t) => a + (b - a) * t
export const unit = (t, d) => (t < 0 ? 0 : d === 0 ? 1 : clamp(t / d))
function bezier(x, [a, b, c, d]) {
  const evalAt = (t, p, q) => 3 * t * (1 - t) * ((1 - t) * p + t * q) + t * t * t
  let lo = 0,
    hi = 1
  for (let i = 0; i < 15; i++) {
    let t = (lo + hi) / 2
    if (evalAt(t, a, c) < x) lo = t
    else hi = t
  }
  return evalAt((lo + hi) / 2, b, d)
}
export function ease(c, t) {
  if (t <= 0 || t >= 1) return clamp(t)
  switch (c.ease) {
    case 'Linear':
      return t
    case 'Ease In':
      return t * t * t
    case 'Ease In Out':
      return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
    case 'Custom':
      return bezier(t, c.curve || [0.16, 1, 0.3, 1])
    case 'Spring': {
      const a = (c.damping ?? 17) / 2,
        k = c.stiffness ?? 165
      const w = Math.sqrt(Math.abs(k - a * a)),
        s = t * 0.7
      const tail =
        w < 0.001
          ? Math.exp(-a * s) * (1 + a * s)
          : a * a < k
            ? Math.exp(-a * s) * (Math.cos(w * s) + (a / w) * Math.sin(w * s))
            : ((a + w) * Math.exp((w - a) * s) + (w - a) * Math.exp((-w - a) * s)) / (2 * w)
      return 1 - tail * (1 - t ** 4)
    }
    default:
      return 1 - (1 - t) ** 3
  }
}
// One virtual clock per stage. A new gesture replaces the current job.
// Delay is part of the clock, so pause and playback speed apply to it as well.
export function useClock(c, options) {
  const [, paint] = useReducer((i) => i + 1, 0)
  const [m] = useState(() => ({
    visible: false,
    elapsed: 0,
    running: false,
    hold: false,
    paint,
    e(t, d = c.duration) {
      return ease(c, unit(t, d))
    },
    stop() {
      this.job = null
      this.running = false
    },
    run(len, draw, done, delay = c.delay, repeat = false) {
      this.wait = 0
      const job = { len, draw, done, delay, repeat }
      this.job = job
      this.elapsed = 0
      this.running = true
      if (this.reduced || (!len && !delay)) {
        draw(len, 0, 1)
        this.emit(len + delay, job)
        this.stop()
        paint()
        if (!repeat) done?.()
      } else {
        draw(-delay, 0, 0)
        this.emit(0, job)
        paint()
        this.wake?.()
      }
    },
    emit(t, job) {
      this.onTime?.(t, job.len + job.delay, job.delay)
    },
    tween(fn, done, delay = c.delay) {
      this.run(c.duration, (t) => fn(this.e(t)), done, delay)
    },
  }))
  Object.assign(m, options)
  useLayoutEffect(() => {
    let last = 0,
      raf = 0,
      live = true
    const wake = () => {
      if (!live || raf || !m.visible || document.hidden || m.paused || m.hold || (!m.job && !m.wait))
        return
      raf = requestAnimationFrame(tick)
    }
    const tick = (now) => {
      raf = 0
      if (!live || !m.visible || m.paused || document.hidden || m.hold) {
        last = 0
        return
      }
      let dt = (last ? Math.min(now - last, 100) : 0) * m.speed
      last = now
      const j = m.job
      if (j) {
        m.elapsed += dt
        const t = Math.min(m.elapsed - j.delay, j.len)
        j.draw(t, Math.max(0, Math.min(t, dt)), unit(t, j.len))
        m.emit(t + j.delay, j)
        if (t >= j.len && m.job === j) {
          if (j.repeat && m.loop) {
            m.elapsed %= j.len + j.delay
            j.done?.()
          } else {
            m.stop()
            j.done?.()
            if (!m.job && m.loop && !m.reduced) m.wait = 550
          }
        }
        paint()
      } else if (m.wait) {
        m.wait = Math.max(0, m.wait - dt)
        if (!m.wait && m.loop) m.restart()
      }
      if ((!m.job && !m.wait) || m.hold) last = 0
      wake()
    }
    m.wake = wake
    const changed = () => {
      last = 0
      wake()
    }
    document.addEventListener('visibilitychange', changed)
    wake()
    return () => {
      live = false
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', changed)
    }
  }, [m])
  useLayoutEffect(() => {
    m.wake?.()
  })
  return m
}
export const photo = (k) => './photos/' + k + '.webp'
export const views = [
  ['arch', 'Still forms', 'A study of light and space.'],
  ['coast', 'Riviera', 'Along the rocky coast.'],
  ['desert', 'Dunes', 'A landscape shaped by wind.'],
  ['chair', 'At home', 'Quiet corners and warm tones.'],
  ['poppy', 'Scarlet', 'An intimate look at color.'],
  ['arch2', 'Shadow', 'Light across concrete.'],
]
