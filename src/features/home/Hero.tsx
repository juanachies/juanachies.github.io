import type { MouseEvent } from 'react'
import { Container } from '../../ui/Container'
import styles from './Hero.module.css'
import { LivingSystemsVisual } from './LivingSystemsVisual'

export function Hero() {
  const handleCvClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
  }

  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-title"
      data-gsap-hero
    >
      <Container className={styles.grid}>
        <div className={styles.content}>
          <p className={styles.label} data-gsap-hero-enter>
            SOFTWARE DEVELOPER / AI BACKGROUND
          </p>

          <h1
            className={styles.title}
            id="hero-title"
            data-gsap-hero-enter
          >
            I build software at the intersection of data, intelligence, and
            engineering.
          </h1>

          <p className={styles.description} data-gsap-hero-enter>
            I&apos;m a Software Developer with a background in Artificial
            Intelligence, focused on building practical solutions through
            software engineering, data, and applied AI.
          </p>

          <div className={styles.actions} data-gsap-hero-enter>
            <a className={styles.primaryAction} href="#work">
              Explore my work
            </a>
            <a
              className={styles.cvAction}
              href="#cv"
              aria-disabled="true"
              aria-label="Download CV — available soon"
              title="CV available soon"
              onClick={handleCvClick}
            >
              <span>Download CV</span>
              <span className={styles.cvStatus} aria-hidden="true">
                Soon
              </span>
            </a>
          </div>

          <ul
            className={styles.supportingInfo}
            aria-label="Location and availability"
            data-gsap-hero-enter
          >
            <li>Rosario, Argentina.</li>
            <li>Open to remote opportunities.</li>
          </ul>
        </div>

        <LivingSystemsVisual />
      </Container>
    </section>
  )
}
