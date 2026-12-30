import React, { useEffect, useState, useRef, useLayoutEffect } from 'react'
import { useClock } from '../../hooks/motion'
import '../../styles/experiments.css'
export const loops = ['orbit', 'drift', 'pulse', 'glide']
export function getConfig(item, preset, changes = {}) {
  return { ...item.base, ...item.variants[preset], ...changes, preset }
}
function Engine({ Scene, c, ...props }) {
  const m = useClock(c, props)
  return <Scene m={m} c={c} {...props} />
}
export default function SceneHost({
  Scene,
  item,
  preset = 'Editorial',
  changes,
  sequence = 0,
  paused = false,
  speed = 1,
  loop = loops.includes(item.id),
  onTime,
  autoDemo = false,
  onAction,
}) {
  const box = useRef(null)
  const [rect, size] = useState([0, 0])
  const [visible, show] = useState(false)
  const [covered, cover] = useState(false)
  const [entered, enter] = useState(0)
  const [round, reset] = useState(0)
  const [reduced, reduce] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const c = getConfig(item, preset, changes)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => size([e.contentRect.width, e.contentRect.height]))
    let previous = false
    const io = new IntersectionObserver(
      ([e]) => {
        const yes = e.isIntersecting && e.intersectionRatio >= 0.01
        show(yes)
        if (yes && !previous) enter((n) => n + 1)
        previous = yes
      },
      { threshold: [0, 0.01] },
    )
    ro.observe(box.current)
    io.observe(box.current)
    const container = box.current.closest('main')
    const observer = new MutationObserver(() => cover(container.inert))
    if (container) {
      observer.observe(container, { attributes: true, attributeFilter: ['inert'] })
      cover(container.inert)
    }
    return () => {
      ro.disconnect()
      io.disconnect()
      observer.disconnect()
    }
  }, [])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => reduce(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  const [w, h] = rect
  const key = JSON.stringify([item.id, preset, c, round, sequence, reduced])
  return (
    <div
      className={'scene ' + item.id + ' ' + preset.toLowerCase()}
      ref={box}
      data-preset={preset}
      style={{
        '--bg': c.bg,
        '--fg': c.fg,
        '--accent': c.accent,
        '--type': c.font + 'px',
        '--weight': c.weight,
        '--fit': Math.min(1.5, w / 420, h / 260),
        '--round': (c.r || 0) + 'px',
      }}
    >
      {w > 0 && h > 0 && entered > 0 && (
        <Engine
          Scene={Scene}
          key={key}
          item={item}
          {...{
            w,
            h,
            c,
            preset,
            paused: paused || covered,
            visible,
            entered,
            reduced,
            onTime,
            speed,
            loop,
            onAction,
          }}
          restart={() => reset((n) => n + 1)}
          demo={Boolean(sequence || round || autoDemo)}
        />
      )}
    </div>
  )
}
