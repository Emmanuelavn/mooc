'use client'
import { useEffect } from 'react'

interface KeyboardShortcutsOptions {
  onNext?: () => void
  onPrev?: () => void
  onEscape?: () => void
  enabled?: boolean
}

export function useKeyboardShortcuts({ onNext, onPrev, onEscape, enabled = true }: KeyboardShortcutsOptions) {
  useEffect(() => {
    if (!enabled) return

    function handleKeyDown(e: KeyboardEvent) {
      // Ignore si on est dans un input/textarea
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return
      }

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          onNext?.()
          break
        case 'ArrowLeft':
          e.preventDefault()
          onPrev?.()
          break
        case 'Escape':
          e.preventDefault()
          onEscape?.()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onNext, onPrev, onEscape, enabled])
}
