import { useCallback, useLayoutEffect, useState } from 'react'

const STORAGE_KEY = 'meridian-theme'

function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#10110f' : '#f3f0e8')
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useLayoutEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Private browsing can block storage. The theme still changes for this view.
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
