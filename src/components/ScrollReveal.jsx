import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Elements that rise into view as they enter the viewport.
// Elements entering together get a micro-cascade (40ms steps, capped so total stagger < 250ms).
const TARGETS = [
  '.section .container > *:not(.hero-grid)',
  '.real-flow-heading',
  '.real-flow-board',
  '.proof-strip li',
  '.capability-item',
  '.card',
  '.hx-pain',
  '.hx-tile',
  '.hx-roadmap',
  '.hx-step-list li',
  '.hx-principles li',
  '.hx-partners li',
  '.hx-cta-grid > div',
  '.sol-card',
  'main section > .container > h2',
].join(',')

const STEP_MS = 40
const MAX_STEPS = 6

export default function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    root.classList.add('motion-ready')
    const els = Array.from(document.querySelectorAll(TARGETS))
      .filter(el => !el.closest('.hero-grid') && !el.dataset.revealed)
      // a wrapper whose children animate stays still — avoids double motion
      .filter((el, _, all) => !all.some(other => other !== el && el.contains(other)))

    els.forEach(el => el.classList.add('reveal'))

    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((entry, i) => {
        entry.target.style.setProperty('--reveal-delay', `${Math.min(i, MAX_STEPS) * STEP_MS}ms`)
        entry.target.classList.add('is-revealed')
        entry.target.dataset.revealed = '1'
        io.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}
