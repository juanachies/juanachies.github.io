import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Container } from '../ui/Container'
import styles from './Header.module.css'

const navigationItems = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'About', href: '#about' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
] as const

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 48rem)')

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false)
      }
    }

    desktopQuery.addEventListener('change', handleBreakpointChange)

    return () => {
      desktopQuery.removeEventListener('change', handleBreakpointChange)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMenuOpen])

  const handleNavigationClick = () => {
    setIsMenuOpen(false)
  }

  const handleCvClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setIsMenuOpen(false)
  }

  return (
    <header className={styles.header} id="top">
      <Container className={styles.inner}>
        <a
          className={styles.wordmark}
          href="#top"
          aria-label="JUANA CHIES. — back to top"
        >
          JUANA CHIES.
        </a>

        <button
          ref={menuButtonRef}
          className={styles.menuButton}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          className={styles.navigation}
          id="primary-navigation"
          aria-label="Primary navigation"
          data-open={isMenuOpen}
        >
          {navigationItems.map((item) => (
            <a
              className={styles.link}
              href={item.href}
              key={item.href}
              onClick={handleNavigationClick}
            >
              {item.label}
            </a>
          ))}

          <a
            className={`${styles.link} ${styles.cvLink}`}
            href="#cv"
            aria-disabled="true"
            aria-label="CV — available soon"
            title="CV available soon"
            onClick={handleCvClick}
          >
            <span>CV</span>
            <span className={styles.cvStatus} aria-hidden="true">
              Soon
            </span>
          </a>
        </nav>
      </Container>
    </header>
  )
}
