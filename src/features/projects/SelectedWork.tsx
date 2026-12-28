import { projects } from '../../data/projects'
import { Container } from '../../ui/Container'
import { SectionHeading } from '../../ui/SectionHeading'
import styles from './SelectedWork.module.css'
import { ProjectCard } from './ProjectCard'

export function SelectedWork() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-title">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          id="work-title"
          className={styles.heading}
        />

        <div className={styles.grid} data-gsap-project-grid>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  )
}
