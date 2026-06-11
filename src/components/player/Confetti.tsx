'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  color: string
  size: number
  rotation: number
  rotationSpeed: number
  opacity: number
  shape: 'rect' | 'circle'
}

const COLORS = ['#6366F1', '#818CF8', '#A78BFA', '#34D399', '#F59E0B', '#F472B6', '#38BDF8', '#FB923C']

export default function Confetti({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const particles = useRef<Particle[]>([])

  useEffect(() => {
    if (!active) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const cvs = canvas // non-null alias for use in closures
    const ctx = cvs.getContext('2d')!
    cvs.width = window.innerWidth
    cvs.height = window.innerHeight

    // Spawn particles in bursts
    function spawn(count: number) {
      for (let i = 0; i < count; i++) {
        particles.current.push({
          x: Math.random() * cvs.width,
          y: -10 - Math.random() * 60,
          vx: (Math.random() - 0.5) * 4,
          vy: 2 + Math.random() * 5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 6 + Math.random() * 10,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
          opacity: 1,
          shape: Math.random() > 0.5 ? 'rect' : 'circle',
        })
      }
    }

    spawn(120)
    setTimeout(() => spawn(80), 400)
    setTimeout(() => spawn(60), 900)

    function draw() {
      ctx.clearRect(0, 0, cvs.width, cvs.height)
      particles.current = particles.current.filter(p => p.opacity > 0.02)

      for (const p of particles.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.08 // gravity
        p.vx *= 0.995
        p.rotation += p.rotationSpeed
        if (p.y > cvs.height * 0.7) p.opacity -= 0.025

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      if (particles.current.length > 0) {
        animRef.current = requestAnimationFrame(draw)
      } else {
        ctx.clearRect(0, 0, cvs.width, cvs.height)
      }
    }

    animRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animRef.current)
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ width: '100vw', height: '100vh' }}
    />
  )
}
