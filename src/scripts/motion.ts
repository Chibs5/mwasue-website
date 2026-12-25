// Scroll reveal ([data-reveal]) and counting numbers ([data-count]).
// Both are extras: the page is complete without them.

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Fade and lift elements into view the first time they are scrolled to. */
function revealOnScroll() {
  // Only hide what is still below the screen, so nothing visible ever blinks out.
  const waiting = [...document.querySelectorAll<HTMLElement>('[data-reveal]')].filter(
    (element) => element.getBoundingClientRect().top > window.innerHeight,
  )

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        observer.unobserve(element)
        element.classList.remove('reveal-wait')
        element.animate(
          [
            { opacity: 0, translate: '0 1.5rem' },
            { opacity: 1, translate: '0 0' },
          ],
          // Items that arrive together follow each other slightly.
          { duration: 600, delay: Math.min(order++, 5) * 90, easing: ease, fill: 'backwards' },
        )
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )

  for (const element of waiting) {
    element.classList.add('reveal-wait')
    observer.observe(element)
  }
}

/** Count from zero to the number already written in the element, keeping any suffix. */
function count(element: HTMLElement) {
  const match = element.textContent?.trim().match(/^(\d+)(\D*)$/)
  if (!match) return

  const [, digits, suffix] = match
  const target = Number(digits)
  const start = performance.now()

  const frame = (now: number) => {
    const progress = Math.min(Math.max((now - start) / 1200, 0), 1)
    element.textContent = `${Math.round(target * (1 - (1 - progress) ** 3))}${suffix}`
    if (progress < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

function countWhenSeen() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      count(entry.target as HTMLElement)
    }
  })

  document.querySelectorAll('[data-count]').forEach((element) => observer.observe(element))
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealOnScroll()
  countWhenSeen()
}
