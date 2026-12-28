import type { ComponentPropsWithoutRef } from 'react'
import styles from './TechnologyTag.module.css'

type TechnologyTagProps = ComponentPropsWithoutRef<'span'>

export function TechnologyTag({
  children,
  className,
  ...props
}: TechnologyTagProps) {
  const classes = [styles.tag, className].filter(Boolean).join(' ')

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  )
}
