import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const THEME_STORAGE_KEY = 'portfolio-theme'

export default function useTheme() {
  const activeTransitionId = useRef(0)
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    const initialTheme = storedTheme === 'light' ? 'light' : 'dark'

    document.documentElement.dataset.theme = initialTheme
    return initialTheme
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const applyTheme = () => {
      setTheme(nextTheme)
      root.dataset.theme = nextTheme
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    }

    if (typeof document.startViewTransition !== 'function' || reduceMotion) {
      const transitionId = ++activeTransitionId.current
      root.dataset.themeTransitioning = String(transitionId)
      applyTheme()
      window.requestAnimationFrame(() => {
        if (activeTransitionId.current === transitionId) {
          root.removeAttribute('data-theme-transitioning')
        }
      })
      return
    }

    const hasPointerPosition = event.detail > 0
    const originX = hasPointerPosition ? event.clientX : window.innerWidth / 2
    const originY = hasPointerPosition ? event.clientY : window.innerHeight / 2
    const transitionId = ++activeTransitionId.current

    root.style.setProperty('--theme-origin-x', `${originX}px`)
    root.style.setProperty('--theme-origin-y', `${originY}px`)
    root.dataset.themeTransitioning = String(transitionId)

    const transition = document.startViewTransition(() => {
      flushSync(applyTheme)
    })
    const clearTransitionState = () => {
      if (activeTransitionId.current === transitionId) {
        root.removeAttribute('data-theme-transitioning')
      }
    }

    transition.finished.then(clearTransitionState, clearTransitionState)
  }

  return { theme, toggleTheme }
}
