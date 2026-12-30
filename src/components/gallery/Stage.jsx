import React from 'react'
import SceneHost from './SceneHost'
export { getConfig, loops } from './SceneHost'
const scenes = import.meta.glob('../../experiments/*/index.jsx', { eager: true, import: 'default' })
export default function Stage({ item, ...props }) {
  return (
    <SceneHost Scene={scenes['../../experiments/' + item.name + '/index.jsx']} item={item} {...props} />
  )
}
