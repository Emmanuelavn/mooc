'use client'
import { useEffect, useState, useCallback } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: Theme
  resolvedTheme: 'light' | 'dark'
}

const STORAGE_KEY = 'case-lms-theme'

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [state, setState] = useState<ThemeState>({
    theme: 'system',
    resolvedTheme: 'light',
  })

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
    const theme = stored || 'system'
    const resolvedTheme = theme === 'system' ? getSystemTheme() : theme
    
    setState({ theme, resolvedTheme })
    
    if (theme === 'system') {
      document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
    } else {
      document.documentElement.classList.toggle('dark', theme === 'dark')
    }
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (state.theme === 'system') {
        const newTheme = getSystemTheme()
        setState(prev => ({ ...prev, resolvedTheme: newTheme }))
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [state.theme])

  const setTheme = useCallback((newTheme: Theme) => {
    localStorage.setItem(STORAGE_KEY, newTheme)
    const resolvedTheme = newTheme === 'system' ? getSystemTheme() : newTheme
    setState({ theme: newTheme, resolvedTheme })
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
  }, [])

  const toggleTheme = useCallback(() => {
    const next = state.resolvedTheme === 'light' ? 'dark' : 'light'
    setTheme(next)
  }, [state.resolvedTheme, setTheme])

  return {
    theme: state.theme,
    resolvedTheme: state.resolvedTheme,
    isDark: state.resolvedTheme === 'dark',
    setTheme,
    toggleTheme,
  }
}
