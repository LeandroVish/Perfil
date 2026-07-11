import type { Directive } from 'vue'

// Scroll reveal premium: fade + blur + rise, com stagger opcional.
// Uso: v-reveal  ou  v-reveal="{ delay: 120 }"  ou  v-reveal.stagger nos filhos.

interface RevealOptions {
  delay?: number
  y?: number
}

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observer =
  typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-in')
              obs.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      )
    : null

export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
  mounted(el, binding) {
    if (prefersReduced() || !observer) {
      el.classList.add('reveal-in')
      return
    }

    const { delay = 0, y } = binding.value ?? {}
    el.classList.add('reveal')
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)
    if (typeof y === 'number') el.style.setProperty('--reveal-y', `${y}px`)

    // Stagger automático: filhos diretos com [data-reveal-item] entram em cascata.
    const items = el.querySelectorAll<HTMLElement>('[data-reveal-item]')
    items.forEach((item, i) => {
      item.style.setProperty('--reveal-delay', `${i * 80}ms`)
    })

    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
