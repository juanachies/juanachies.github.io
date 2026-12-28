import { Container } from '../ui/Container'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p className={styles.wordmark}>JUANA CHIES.</p>
        <p className={styles.context}>Software Developer / AI Background</p>
        <a className={styles.topLink} href="#top">
          Back to top
        </a>
      </Container>
    </footer>
  )
}
