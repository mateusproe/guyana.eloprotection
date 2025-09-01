'use client'

import { useState, useEffect } from 'react'

export type Theme = 'light' | 'dark'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') as Theme
    const initialTheme = savedTheme || 'dark'
    
    setTheme(initialTheme)
    
    // Update document attributes
    document.documentElement.setAttribute('data-theme', initialTheme)
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // Listen for theme changes dispatched elsewhere
    const onThemeChange = (e: Event) => {
      // CustomEvent with detail: Theme
      const detail = (e as CustomEvent).detail as Theme | undefined
      const next = detail || (localStorage.getItem('theme') as Theme) || 'dark'
      setTheme(next)
      document.documentElement.setAttribute('data-theme', next)
      if (next === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
    window.addEventListener('themechange', onThemeChange as EventListener)

    // Sync across tabs or other hook instances via storage events
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        const next = e.newValue as Theme
        setTheme(next)
        document.documentElement.setAttribute('data-theme', next)
        if (next === 'dark') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      }
    }
    window.addEventListener('storage', onStorage)

    return () => {
      window.removeEventListener('themechange', onThemeChange as EventListener)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    
    // Update document attributes
    document.documentElement.setAttribute('data-theme', newTheme)
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // Broadcast theme change so other hook instances update
    try {
      const evt = new CustomEvent('themechange', { detail: newTheme })
      window.dispatchEvent(evt)
    } catch {}
  }

  return { theme, toggleTheme, mounted }
}
