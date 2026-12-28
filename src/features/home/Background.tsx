import { backgroundItems } from '../../data/homepage'
import { Container } from '../../ui/Container'
import { SectionHeading } from '../../ui/SectionHeading'
import styles from './Background.module.css'

export function Background() {
  return (
    <section
      className={styles.section}
      id="background"
      aria-labelledby="background-title"
      data-gsap-section
    >
      <Container>
        <SectionHeading
          eyebrow="Background"
          title="Education, experience, and recognition."
          id="background-title"
          className={styles.heading}
        />

        <div className={styles.timeline}>
          {backgroundItems.map((item) => (
            <article className={styles.item} key={item.label}>
              <p className={styles.label}>{item.label}</p>
              <div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
              <p className={styles.status}>{item.status}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
