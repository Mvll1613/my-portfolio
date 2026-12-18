import type { Directive } from 'vue'

const revealWhenVisible = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue

    entry.target.setAttribute('data-reveal', 'visible')
    observer.unobserve(entry.target)
  }
}, { rootMargin: '0px 0px -10% 0px' })

const vReveal: Directive<HTMLElement, number | undefined> = {
  beforeMount(element, { value: delayInMs = 0 }) {
    element.setAttribute('data-reveal', 'hidden')
    element.style.animationDelay = `${delayInMs}ms`
  },
  mounted(element) {
    revealWhenVisible.observe(element)
  },
  unmounted(element) {
    revealWhenVisible.unobserve(element)
  }
}

export {
  vReveal
}
