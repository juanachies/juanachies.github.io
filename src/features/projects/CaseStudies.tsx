import { projects } from '../../data/projects'
import { Container } from '../../ui/Container'
import styles from './CaseStudies.module.css'
import { ProjectCaseStudy } from './ProjectCaseStudy'

export function CaseStudies() {
  return (
    <section className={styles.section} aria-label="Project case studies">
      <Container className={styles.list}>
        {projects.map((project) =>
          project.caseStudy ? (
            <ProjectCaseStudy key={project.id} project={project} />
          ) : null,
        )}
      </Container>
    </section>
  )
}
