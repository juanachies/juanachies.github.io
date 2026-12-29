import { Component, type ErrorInfo, type ReactNode, useState } from 'react'
import BioSculpture from '../../graphics/components/BioSculpture'
import styles from './LivingSystemsVisual.module.css'

function supportsWebGl() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { error: string }
> {
  state = { error: '' }

  static getDerivedStateFromError(error: Error) {
    return { error: error.message }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Living Systems scene failed to mount', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className={styles.sceneError}>
          3D scene error: {this.state.error}
        </div>
      )
    }

    return this.props.children
  }
}

export function LivingSystemsVisual() {
  const [webGlAvailable] = useState(() => supportsWebGl())

  return (
    <div
      className={styles.visual}
      role="img"
      aria-label="Interactive free-floating translucent biological sculpture"
      data-gsap-hero-visual
    >
      {webGlAvailable ? (
        <SceneErrorBoundary>
          <BioSculpture />
        </SceneErrorBoundary>
      ) : (
        <div className={styles.fallback}>
          Living systems visualization requires WebGL.
        </div>
      )}

    </div>
  )
}
