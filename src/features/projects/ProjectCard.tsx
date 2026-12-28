import type { Project } from '../../types/project'
import { TechnologyTag } from '../../ui/TechnologyTag'
import styles from './ProjectCard.module.css'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cardClasses = [
    styles.card,
    project.featured ? styles.featured : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cardClasses} data-gsap-project-card>
      <div className={styles.visual}>
        {project.image ? (
          <img
            className={styles.image}
            src={project.image.src}
            alt={project.image.alt}
          />
        ) : (
          <div
            className={styles.visualPlaceholder}
            role="img"
            aria-label={`${project.placeholderLabel} — project visual placeholder`}
          >
            <span>{project.placeholderLabel}</span>
            <span className={styles.placeholderStatus}>Visual placeholder</span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <p className={styles.category}>{project.category}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        {project.technologies.length > 0 ? (
          <ul className={styles.technologies} aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>
                <TechnologyTag>{technology}</TechnologyTag>
              </li>
            ))}
          </ul>
        ) : null}

        {project.links && project.links.length > 0 ? (
          <ul className={styles.links} aria-label="Project links">
            {project.links.map((link) => (
              <li key={`${link.label}-${link.href}`}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        ) : null}

        {project.caseStudy ? (
          <a
            className={styles.caseStudyLink}
            href={`#case-study-${project.id}`}
          >
            Read case study
          </a>
        ) : null}
      </div>
    </article>
  )
}
