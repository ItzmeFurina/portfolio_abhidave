import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    let previousScrollY = window.scrollY
    let scrollDirection = 'down'

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY !== previousScrollY) {
        scrollDirection = currentScrollY > previousScrollY ? 'down' : 'up'
        previousScrollY = currentScrollY
      }
    }

    window.addEventListener('scroll', updateScrollDirection, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        updateScrollDirection()
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-from-up', 'reveal-from-down')
            entry.target.classList.add(`reveal-from-${scrollDirection}`, 'is-visible')
          } else {
            entry.target.classList.remove('is-visible', 'reveal-from-up', 'reveal-from-down')
          }
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateScrollDirection)
    }
  }, [])
}
