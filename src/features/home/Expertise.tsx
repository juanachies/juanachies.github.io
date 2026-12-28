import { expertiseItems } from '../../data/homepage'
import { Container } from '../../ui/Container'
import { SectionHeading } from '../../ui/SectionHeading'
import styles from './Expertise.module.css'

export function Expertise() {
  return (
    <section
      className={styles.section}
      id="expertise"
      aria-labelledby="expertise-title"
      data-gsap-section
    >
      <Container>
        <SectionHeading
          eyebrow="Expertise"
          title="Where software, data, and intelligence meet."
          id="expertise-title"
          className={styles.heading}
        />

        <div className={styles.grid}>
          {expertiseItems.map((item, index) => (
            <article className={styles.item} key={item.title}>
              <div className={styles.index} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>

              <div className={styles.details}>
                <p className={styles.detailLabel}>Connected projects</p>
                <p>{item.projects.join(' · ')}</p>
              </div>

              <p className={styles.placeholder}>{item.technologyStatus}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
