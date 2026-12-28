import { useEffect } from 'react'
import type { RefObject } from 'react'
import {
  createGsapContext,
  gsap,
} from './gsap'

export function usePortfolioAnimations(
  scopeRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const scope = scopeRef.current

    if (!scope) {
      return
    }

    const setupAnimations = () => {
      const hero = scope.querySelector<HTMLElement>('[data-gsap-hero]')

      if (hero) {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('[data-gsap-hero-enter]', {
            opacity: 0,
            y: 24,
            duration: 0.75,
            stagger: 0.08,
            clearProps: 'transform',
          })

        const visual = scope.querySelector<HTMLElement>(
          '[data-gsap-hero-visual]',
        )

        if (visual) {
          gsap.fromTo(
            visual,
            { opacity: 0.72, scale: 0.96, yPercent: 3 },
            {
              opacity: 1,
              scale: 1,
              yPercent: -2,
              ease: 'none',
              scrollTrigger: {
                trigger: hero,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            },
          )
        }
      }

      gsap.utils
        .toArray<HTMLElement>('[data-gsap-section]')
        .forEach((section) => {
          gsap.from(section, {
            opacity: 0,
            y: 28,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          })
        })

      const projectGrid = scope.querySelector<HTMLElement>(
        '[data-gsap-project-grid]',
      )

      if (projectGrid) {
        gsap.from(
          projectGrid.querySelectorAll<HTMLElement>(
            '[data-gsap-project-card]',
          ),
          {
            opacity: 0,
            y: 36,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: projectGrid,
              start: 'top 82%',
              once: true,
            },
          },
        )
      }
    }

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = createGsapContext(scope, setupAnimations)

      return () => {
        context.revert()
      }
    })

    return () => media.revert()
  }, [scopeRef])
}
