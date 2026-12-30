import { useLayoutEffect, useRef } from 'react'
import { photo } from '../../hooks/motion'
export default function Veil({ m, c, entered, demo }) {
  const s = useRef({ p: 1 }).current
  const start = () => m.tween((p) => (s.p = Math.max(0, Math.min(1, p))))
  useLayoutEffect(() => {
    if (c.trigger === 'Scroll' || demo) start()
  }, [entered])
  let [x, y] = { Up: [0, -1], Down: [0, 1], Left: [-1, 0], Right: [1, 0] }[c.direction]
  return (
    <button className="cover veil-button" onClick={start} aria-label="Replay curtain">
      <img
        className="cover"
        src={photo('poppy')}
        alt="Scarlet poppy on black"
        style={{ transform: 'scale(' + (1 + (1 - s.p) * (c.scale - 1)) + ')' }}
      />
      <span
        className="cover"
        style={{
          background: c.accent,
          transform: 'translate3d(' + 100 * x * s.p + '%,' + 100 * y * s.p + '%,0)',
        }}
      />
      <small style={{ left: c.pad, bottom: c.pad, fontSize: c.font }}>FLORA / 01</small>
    </button>
  )
}
