import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { AccentColor, Formation, Slide } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

export function parseText(txt: string): string {
  return (txt || '').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\*(.*?)\*/g, '<b>$1</b>')
}

export function calcMaxScore(slides: Slide[]): number {
  return slides.reduce((acc, sl) => {
    if (sl.type === 'quiz' || sl.type === 'scenario') return acc + (sl.points || 20)
    if (sl.type === 'exam') return acc + (sl.questions ? sl.questions.length * 15 : 0)
    if (sl.type === 'accordion' || sl.type === 'flipcard') return acc + 10
    if (sl.type === 'bullets' || sl.type === 'recap') return acc + 5
    return acc
  }, 0)
}

export const accentClasses: Record<AccentColor, { bar: string; text: string; bg: string; border: string; badge: string }> = {
  green:  { bar: 'from-emerald-500 to-teal-400',   text: 'text-emerald-600', bg: 'bg-emerald-50',  border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-700' },
  blue:   { bar: 'from-indigo-500 to-violet-500',   text: 'text-indigo-600',  bg: 'bg-indigo-50',   border: 'border-indigo-200',  badge: 'bg-indigo-100 text-indigo-700' },
  purple: { bar: 'from-violet-500 to-purple-500',   text: 'text-violet-600',  bg: 'bg-violet-50',   border: 'border-violet-200',  badge: 'bg-violet-100 text-violet-700' },
  amber:  { bar: 'from-amber-500 to-orange-400',    text: 'text-amber-600',   bg: 'bg-amber-50',    border: 'border-amber-200',   badge: 'bg-amber-100 text-amber-700' },
  red:    { bar: 'from-rose-500 to-pink-500',       text: 'text-rose-600',    bg: 'bg-rose-50',     border: 'border-rose-200',    badge: 'bg-rose-100 text-rose-700' },
}

export function getAccent(color?: AccentColor) {
  return accentClasses[color || 'green']
}

export function getFormationStats(formations: Formation[]) {
  const total = formations.length
  const totalSlides = formations.reduce((acc, f) => acc + (f.slides?.length || 0), 0)
  const published = formations.filter((f) => f.publie).length
  return { total, totalSlides, published }
}
