'use client'
import { create } from 'zustand'
import { FormationPayload } from '@/lib/types'
import { calcMaxScore } from '@/lib/utils'
import { saveProgress, loadProgress, clearProgress } from '@/lib/db'

type PlayerScreen = 'entry' | 'resume' | 'playing' | 'end'

interface PlayerStore {
  screen: PlayerScreen
  payload: FormationPayload | null
  rawCode: string
  cur: number
  score: number
  maxScore: number
  scoredSlides: number[]

  setScreen: (s: PlayerScreen) => void
  launchFormation: (payload: FormationPayload, rawCode: string) => void
  resumeFormation: () => void
  restartFormation: () => void
  goTo: (idx: number) => void
  addScore: (n: number) => void
  addScoreForSlide: (slideIdx: number, pts: number) => void
  showEnd: () => void
  reset: () => void
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  screen: 'entry',
  payload: null,
  rawCode: '',
  cur: 0,
  score: 0,
  maxScore: 0,
  scoredSlides: [],

  setScreen: (screen) => set({ screen }),

  launchFormation: (payload, rawCode) => {
    const maxScore = calcMaxScore(payload.slides)
    const savedProg = loadProgress(payload.formation.id)
    if (savedProg && savedProg.cur > 0 && savedProg.cur < payload.slides.length - 1) {
      set({ payload, rawCode, maxScore, screen: 'resume', cur: savedProg.cur, score: savedProg.score, scoredSlides: [] })
    } else {
      set({ payload, rawCode, maxScore, screen: 'playing', cur: 0, score: 0, scoredSlides: [] })
    }
  },

  resumeFormation: () => {
    const { payload, cur, score } = get()
    if (!payload) return
    saveProgress(payload.formation.id, { cur, score, code: get().rawCode })
    set({ screen: 'playing' })
  },

  restartFormation: () => {
    const { payload } = get()
    if (!payload) return
    clearProgress(payload.formation.id)
    set({ screen: 'playing', cur: 0, score: 0, scoredSlides: [] })
  },

  goTo: (idx) => {
    const { payload, score, rawCode } = get()
    if (!payload) return
    const n = payload.slides.length
    if (idx < 0 || idx >= n) return
    set({ cur: idx })
    saveProgress(payload.formation.id, { cur: idx, score, code: rawCode })
  },

  addScore: (n) => {
    const { score, payload, cur, rawCode } = get()
    const newScore = score + n
    set({ score: newScore })
    if (payload) saveProgress(payload.formation.id, { cur, score: newScore, code: rawCode })
  },

  addScoreForSlide: (slideIdx, pts) => {
    const { scoredSlides, score, payload, cur, rawCode } = get()
    if (scoredSlides.includes(slideIdx)) return
    const newScore = score + pts
    set({ score: newScore, scoredSlides: [...scoredSlides, slideIdx] })
    if (payload) saveProgress(payload.formation.id, { cur, score: newScore, code: rawCode })
  },

  showEnd: () => {
    const { payload } = get()
    if (payload) clearProgress(payload.formation.id)
    set({ screen: 'end' })
  },

  reset: () => {
    set({
      screen: 'entry',
      payload: null,
      rawCode: '',
      cur: 0,
      score: 0,
      maxScore: 0,
      scoredSlides: [],
    })
  },
}))
