const labels = {
  bg: 'Background',
  fg: 'Foreground',
  accent: 'Accent',
  font: 'Font size',
  weight: 'Font weight',
  r: 'Border radius',
  w: 'Width',
  h: 'Height',
  pad: 'Padding',
  gap: 'Gap',
  duration: 'Duration',
  delay: 'Delay',
  stagger: 'Stagger',
  intensity: 'Intensity',
  blur: 'Blur',
  attraction: 'Attraction radius',
  distance: 'Movement',
  textTravel: 'Label travel',
  scale: 'Scale',
  rotation: 'Rotation',
  radius: 'Radius',
  period: 'Revolution',
  boost: 'Hover speed',
  interval: 'Slide interval',
  textDelay: 'Caption delay',
  thickness: 'Line width',
  offset: 'Offset',
  diameter: 'Lens diameter',
  reduction: 'Scale reduction',
  velocity: 'Speed',
  slow: 'Hover speed',
  share: 'Panel width',
  opacity: 'Ring opacity',
  stiffness: 'Stiffness',
  damping: 'Damping',
  status: 'Availability',
  split: 'Split by',
  direction: 'Direction',
  style: 'Underline',
  trigger: 'Start on',
  rows: 'Rows',
  wording: 'Circular text',
  support: 'Supporting text',
  ease: 'Easing',
}
export function properties(item, c) {
  const percent = ['focus', 'stack', 'drift'].includes(item.id)
  const nums = {
    w: percent
      ? item.id === 'drift'
        ? [22, 58, 1, '%']
        : [72, 96, 1, '%']
      : [Math.round(item.base.w * 0.8), Math.round(item.base.w * 1.35)],
    h: percent ? [52, 77, 1, '%'] : [42, 88],
    r: [0, 60],
    font: [Math.round(item.base.font * 0.72), Math.round(item.base.font * 1.2)],
    weight: [300, 800, 10, ''],
    pad: [3, item.id === 'flow' ? 12 : 38],
    gap: [2, 36],
    duration: [0, 3000, 1, 'ms'],
    delay: [0, 2000, 1, 'ms'],
    stagger: [0, 500, 1, 'ms'],
    intensity: [0.2, 2, 0.05, '×'],
    blur: [0, item.id === 'flow' ? 14 : 32],
    distance: [0, 65],
    attraction: [60, 260],
    textTravel: [0, 18],
    scale: [1, item.id === 'lens' || item.id === 'pulse' ? 4 : 1.5, 0.01, '×'],
    rotation: [0, item.id === 'focus' ? 16 : 180, 1, '°'],
    radius: item.id === 'orbit' ? [45, 125] : item.id === 'focus' ? [50, 380] : [65, 160],
    period: [4, 45, 1, 's'],
    boost: [-4, 5, 0.25, '×'],
    interval: [1500, 12000, 100, 'ms'],
    textDelay: [0, 2000, 10, 'ms'],
    thickness: [0.5, 6, 0.5],
    offset: item.id === 'stack' ? [6, 38] : [1, 12],
    diameter: [70, 260],
    reduction: [0.01, 0.12, 0.005, ''],
    velocity: [10, 160, 1, 'px/s'],
    slow: [0, 1, 0.05, '×'],
    share: [44, 70, 1, '%'],
    opacity: [0, 1, 0.05, ''],
    stiffness: [60, 400, 5, ''],
    damping: [10, 38, 1, ''],
  }
  const enums = {
    ease: ['Linear', 'Ease In', 'Ease Out', 'Ease In Out', 'Spring', 'Custom'],
    split: ['Character', 'Word', 'Line'],
    trigger: ['Scroll', 'Manual'],
    direction: item.id === 'drift' ? ['Left', 'Right'] : ['Up', 'Down', 'Left', 'Right'],
    style: ['Sweep', 'Center', 'Double'],
    rows: ['1', '2'],
    status: ['Available', 'Busy', 'Away', 'Offline'],
  }
  return Object.keys(labels)
    .filter(
      (k) =>
        (k in c || (['stiffness', 'damping'].includes(k) && c.ease === 'Spring')) &&
        (!['stiffness', 'damping'].includes(k) || c.ease === 'Spring') &&
        !(k === 'weight' && ['lens', 'veil', 'drift'].includes(item.id)) &&
        !(
          k === 'weight' &&
          ['rise', 'trace', 'glide', 'muse', 'stack'].includes(item.id) &&
          c.preset === 'Editorial'
        ),
    )
    .map((k) => {
      let label = labels[k]
      if (k === 'duration')
        label =
          {
            pull: 'Return duration',
            orbit: 'Hover duration',
            drift: 'Hover duration',
            stack: 'Replay per card',
            lens: 'Entrance duration',
            glide: 'Crossfade',
            focus: 'Return duration',
          }[item.id] || label
      if (k === 'scale' && item.id === 'lens') label = 'Magnification'
      return { k, label, range: nums[k], options: enums[k] }
    })
}
