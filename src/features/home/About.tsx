import { Container } from '../../ui/Container'
import { SectionHeading } from '../../ui/SectionHeading'
import styles from './About.module.css'

export function About() {
  return (
    <section
      className={styles.section}
      id="about"
      aria-labelledby="about-title"
      data-gsap-section
    >
      <Container className={styles.grid}>
        <div className={styles.content}>
          <SectionHeading
            eyebrow="About"
            title="Software engineering with an AI perspective."
            id="about-title"
            className={styles.heading}
          />

          <div className={styles.copy}>
            <p>
              I&apos;m a Software Developer with a background in Artificial
              Intelligence, focused on building practical solutions through
              software engineering, data, and applied AI.
            </p>
            <p>
              I&apos;m interested in applied AI and scientific applications,
              where technology can support complex questions and real-world
              problems.
            </p>
          </div>
        </div>

        <div
          className={styles.portrait}
          role="img"
          aria-label="Reserved space for a real professional portrait"
        >
          <span>Portrait / pending</span>
          <span className={styles.portraitNote}>
            Real professional image to be added
          </span>
        </div>
      </Container>
    </section>
  )
}
