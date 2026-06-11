'use client'
import { useEffect, useRef, useCallback } from 'react'

const ANALYTICS_KEY = 'case-lms-analytics'

export interface FormationAnalytics {
  formationId: string
  formationTitle: string
  totalSessions: number
  totalTimeSpent: number // en secondes
  completedAt: number | null
  bestScore: number
  lastScore: number
  maxScore: number
  lastSlideIndex: number
  totalSlides: number
  history: SessionRecord[]
}

export interface SessionRecord {
  date: number
  duration: number // en secondes
  score: number
  completed: boolean
  slidesViewed: number
}

interface AnalyticsDB {
  formations: Record<string, FormationAnalytics>
  globalStats: {
    totalFormationsStarted: number
    totalFormationsCompleted: number
    totalTimeSpent: number
  }
}

function loadAnalytics(): AnalyticsDB {
  if (typeof window === 'undefined') {
    return { formations: {}, globalStats: { totalFormationsStarted: 0, totalFormationsCompleted: 0, totalTimeSpent: 0 } }
  }
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY)
    if (!raw) return { formations: {}, globalStats: { totalFormationsStarted: 0, totalFormationsCompleted: 0, totalTimeSpent: 0 } }
    return JSON.parse(raw)
  } catch {
    return { formations: {}, globalStats: { totalFormationsStarted: 0, totalFormationsCompleted: 0, totalTimeSpent: 0 } }
  }
}

function saveAnalytics(db: AnalyticsDB): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(db))
  } catch {}
}

export function useFormationTracker(
  formationId: string,
  formationTitle: string,
  totalSlides: number,
  maxScore: number
) {
  const sessionStart = useRef(Date.now())
  const currentSlide = useRef(0)
  const currentScore = useRef(0)

  useEffect(() => {
    sessionStart.current = Date.now()
    const db = loadAnalytics()
    if (!db.formations[formationId]) {
      db.formations[formationId] = {
        formationId,
        formationTitle,
        totalSessions: 0,
        totalTimeSpent: 0,
        completedAt: null,
        bestScore: 0,
        lastScore: 0,
        maxScore,
        lastSlideIndex: 0,
        totalSlides,
        history: [],
      }
      db.globalStats.totalFormationsStarted++
      saveAnalytics(db)
    }
  }, [formationId, formationTitle, totalSlides, maxScore])

  const updateSlide = useCallback((slideIdx: number) => {
    currentSlide.current = slideIdx
    const db = loadAnalytics()
    if (db.formations[formationId]) {
      db.formations[formationId].lastSlideIndex = Math.max(
        db.formations[formationId].lastSlideIndex,
        slideIdx
      )
      saveAnalytics(db)
    }
  }, [formationId])

  const updateScore = useCallback((score: number) => {
    currentScore.current = score
  }, [])

  const completeSession = useCallback((completed: boolean) => {
    const duration = Math.round((Date.now() - sessionStart.current) / 1000)
    const db = loadAnalytics()
    
    if (db.formations[formationId]) {
      const f = db.formations[formationId]
      f.totalSessions++
      f.totalTimeSpent += duration
      f.lastScore = currentScore.current
      f.bestScore = Math.max(f.bestScore, currentScore.current)
      f.lastSlideIndex = currentSlide.current
      
      if (completed && !f.completedAt) {
        f.completedAt = Date.now()
        db.globalStats.totalFormationsCompleted++
      }
      
      f.history.push({
        date: Date.now(),
        duration,
        score: currentScore.current,
        completed,
        slidesViewed: currentSlide.current + 1,
      })
      
      db.globalStats.totalTimeSpent += duration
      saveAnalytics(db)
    }
  }, [formationId])

  useEffect(() => {
    const handleBeforeUnload = () => {
      completeSession(false)
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      completeSession(false)
    }
  }, [completeSession])

  return { updateSlide, updateScore, completeSession }
}

export function getAnalytics(): AnalyticsDB {
  return loadAnalytics()
}

export function getFormationAnalytics(formationId: string): FormationAnalytics | null {
  const db = loadAnalytics()
  return db.formations[formationId] || null
}

export function getAllFormationAnalytics(): FormationAnalytics[] {
  const db = loadAnalytics()
  return Object.values(db.formations).sort((a, b) => {
    if (a.completedAt && !b.completedAt) return -1
    if (!a.completedAt && b.completedAt) return 1
    return (b.history[b.history.length - 1]?.date || 0) - (a.history[a.history.length - 1]?.date || 0)
  })
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins < 60) return `${mins}m ${secs}s`
  const hours = Math.floor(mins / 60)
  const remainMins = mins % 60
  return `${hours}h ${remainMins}m`
}
