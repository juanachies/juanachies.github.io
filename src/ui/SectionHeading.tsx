import type { ReactNode } from 'react'
import styles from './SectionHeading.module.css'

type SectionHeadingProps = {
  title: ReactNode
  eyebrow?: ReactNode
  description?: ReactNode
  headingLevel?: 2 | 3
  id?: string
  className?: string
}

export function SectionHeading({
  title,
  eyebrow,
  description,
  headingLevel = 2,
  id,
  className,
}: SectionHeadingProps) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const classes = [styles.root, className].filter(Boolean).join(' ')

  return (
    <header className={classes}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <Heading
        className={styles.heading}
        data-level={headingLevel}
        id={id}
      >
        {title}
      </Heading>
      {description ? (
        <p className={styles.description}>{description}</p>
      ) : null}
    </header>
  )
}
