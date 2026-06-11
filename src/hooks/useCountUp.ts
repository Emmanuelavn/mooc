'use client'
import { useEffect, useRef, useState } from 'react'

export function useCountUp(target: number, duration = 600) {
  const [value, setValue] = useState(target)
  const prev = useRef(target)

  useEffect(() => {
    if (target === prev.current) return
    const start = prev.current
    const diff = target - start
    const startTime = performance.now()

    function tick(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(start + diff * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
    prev.current = target
  }, [target, duration])

  return value
}
