import { useEffect, useRef } from 'react'
import { createLivingSystemsRenderer } from '../../graphics/scenes/livingSystems'
import styles from './LivingSystemsVisual.module.css'

export function LivingSystemsVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current

    if (!container || !canvas) {
      return
    }

    return createLivingSystemsRenderer(container, canvas)
  }, [])

  return (
    <div
      ref={containerRef}
      className={styles.visual}
      role="img"
      aria-label="Organic generative visual representing interconnected living systems"
      data-gsap-hero-visual
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true">
        Organic generative visual
      </canvas>
      <span className={styles.annotation}>VISUAL / 01</span>
      <span className={styles.caption}>Living system · computational growth</span>
    </div>
  )
}
