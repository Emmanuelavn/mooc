'use client'
import { useEffect, useState, useCallback } from 'react'

type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info'

interface Toast {
  id: string
  title: string
  description?: string
  variant?: ToastVariant
  duration?: number
}

let globalAddToast: ((toast: Omit<Toast, 'id'>) => void) | null = null

export function toast(opts: Omit<Toast, 'id'>) {
  globalAddToast?.(opts)
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((opts: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2, 10)
    const t: Toast = { ...opts, id }
    setToasts(prev => [...prev, t])
    const duration = opts.duration ?? 3500
    setTimeout(() => {
      setToasts(prev => prev.filter(x => x.id !== id))
    }, duration)
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(x => x.id !== id))
  }, [])

  useEffect(() => {
    globalAddToast = addToast
    return () => { globalAddToast = null }
  }, [addToast])

  return { toasts, addToast, removeToast }
}
