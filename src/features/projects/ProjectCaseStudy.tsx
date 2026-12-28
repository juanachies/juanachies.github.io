import type { Project } from '../../types/project'
import { SectionHeading } from '../../ui/SectionHeading'
import { TechnologyTag } from '../../ui/TechnologyTag'
import styles from './ProjectCaseStudy.module.css'

type ProjectCaseStudyProps = {
  project: Project
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const caseStudy = project.caseStudy

  if (!caseStudy) {
    return null
  }

  const detailSections = [
    { label: 'Context & problem', content: caseStudy.context },
    { label: 'My actual contribution', content: caseStudy.contribution },
    { label: 'Technical approach', content: caseStudy.technicalApproach },
    { label: 'Architecture', content: caseStudy.architecture },
    {
      label: 'Important implementation decisions',
      content: caseStudy.decisions,
    },
    { label: 'Challenges & solutions', content: caseStudy.challenges },
    { label: 'Verified results', content: caseStudy.verifiedResults },
  ] as const

  return (
    <article
      className={`${styles.article} ${styles[caseStudy.layout]}`}
      id={`case-study-${project.id}`}
      aria-labelledby={`case-study-title-${project.id}`}
      data-gsap-section
    >
      <div className={styles.header}>
        <SectionHeading
          eyebrow={project.category}
          title={project.title}
          id={`case-study-title-${project.id}`}
        />
        <p className={styles.summary}>{project.description}</p>
      </div>

      <div className={styles.details}>
        {detailSections.map((section) => (
          <section className={styles.detail} key={section.label}>
            <h3>{section.label}</h3>
            <p>{section.content}</p>
          </section>
        ))}
      </div>

      <div className={styles.meta}>
        <section className={styles.metaBlock}>
          <h3>Technologies</h3>
          {project.technologies.length > 0 ? (
            <ul className={styles.tags}>
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <TechnologyTag>{technology}</TechnologyTag>
                </li>
              ))}
            </ul>
          ) : (
            <p>Technology details pending.</p>
          )}
        </section>

        <section className={styles.metaBlock}>
          <h3>Repository & demo</h3>
          {project.links && project.links.length > 0 ? (
            <ul className={styles.links}>
              {project.links.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p>Repository and demo links pending.</p>
          )}
        </section>
      </div>
    </article>
  )
}
