import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function createGsapContext(
  scope: HTMLElement,
  setup: () => void,
) {
  return gsap.context(setup, scope)
}

export { gsap, ScrollTrigger }
