'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePlayerStore } from '@/store/playerStore'
import { decodeFormation } from '@/lib/lzstring'
import { getPreview } from '@/lib/db'
import EntryScreen from './EntryScreen'
import ResumeScreen from './ResumeScreen'
import SlideRouter from './slides/SlideRouter'
import EndScreen from './EndScreen'
import { getAccent, cn } from '@/lib/utils'
import { AccentColor } from '@/lib/types'
import { useCountUp } from '@/hooks/useCountUp'
import { useFormationTracker } from '@/hooks/use-analytics'
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts'
import { GraduationCap, Settings, Star } from 'lucide-react'
import { PLATFORM } from '@/lib/config'
import ThemeToggle from '@/components/ThemeToggle'
import { MOOC_BEGEAF } from '@/lib/seeds/moocBegeaf'
import { MOOC_DPO } from '@/lib/seeds/moocDpo'
import { encodeFormation } from '@/lib/lzstring'

const SEEDS: Record<string, typeof MOOC_BEGEAF> = {
  begeaf: MOOC_BEGEAF,
  dpo: MOOC_DPO,
}

export default function PlayerApp({ seed }: { seed?: string }) {
  const { screen, payload, cur, score, maxScore, launchFormation, goTo, showEnd } = usePlayerStore()
  const [dir, setDir] = useState(1)
  const [prevCur, setPrevCur] = useState(cur)
  if (prevCur !== cur) { setDir(cur > prevCur ? 1 : -1); setPrevCur(cur) }
  const animScore = useCountUp(score, 600)
  const tracker = useFormationTracker(payload?.formation.id || '', payload?.formation.titre || '', payload?.slides.length || 0, maxScore)
  const isPlaying = screen === 'playing' && payload
  useKeyboardShortcuts({
    enabled: !!isPlaying,
    onNext: () => { if (!payload) return; if (cur === payload.slides.length - 1) showEnd(); else goTo(cur + 1) },
    onPrev: () => { if (cur > 0) goTo(cur - 1) },
  })
  useEffect(() => { if (payload) tracker.updateSlide(cur) }, [cur, payload])
  useEffect(() => { if (payload) tracker.updateScore(score) }, [score, payload])
  useEffect(() => {
    if (seed && SEEDS[seed]) {
      const s = SEEDS[seed]
      const payload = { formation: { id: s.id, titre: s.titre, sousTitre: s.sousTitre, guide: s.guide, badges: s.badges, couleur: s.couleur, seuil: s.seuil }, slides: s.slides }
      launchFormation(payload, encodeFormation(payload))
      return
    }
    try { const hash = window.location.hash; if (hash && hash.length > 1) { const data = decodeFormation(hash.slice(1)); if (data) { history.replaceState(null, '', window.location.pathname); launchFormation(data, hash.slice(1)); return } } } catch {}
    try { const preview = getPreview(); if (preview) { const data = decodeFormation(preview); if (data) { launchFormation(data, preview); return } } } catch {}
  }, [seed, launchFormation])

  if (screen === 'entry') return <EntryScreen />
  if (screen === 'resume') return <ResumeScreen />
  if (screen === 'end') return <EndScreen />
  if (!payload) return <EntryScreen />

  const slides = payload.slides; const n = slides.length; const slide = slides[cur]
  const f = payload.formation; const pct = n > 1 ? (cur / (n - 1)) * 100 : 100

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#F8FAFC]">
      <header className="relative h-12 flex items-center justify-between px-4 border-b border-[#E2E8F0] shrink-0 bg-white">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-6 h-6 bg-[#2563EB] rounded flex items-center justify-center shrink-0">
            <GraduationCap size={12} className="text-white" />
          </div>
          <span className="font-medium text-[13px] text-[#0F172A] truncate max-w-[180px] sm:max-w-xs">{f.titre || PLATFORM.name}</span>
          <span className="hidden sm:block text-[11px] text-[#94A3B8] font-mono">{String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {maxScore > 0 && (
            <div className="flex items-center gap-1.5 bg-[#DBEAFE] border border-[#93C5FD] rounded px-2 py-0.5 text-[12px] font-semibold text-[#2563EB]">
              <Star size={10} fill="currentColor" />{animScore}<span className="text-[#94A3B8] font-normal text-[10px]">/ {maxScore}</span>
            </div>
          )}
          <ThemeToggle />
          <Link href="/" aria-label="Retour à l'administration" className="flex items-center gap-1.5 h-6 px-2 rounded text-[11px] font-medium border border-[#E2E8F0] text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
            <Settings size={11} /><span className="hidden sm:inline">Admin</span>
          </Link>
        </div>
      </header>

      <div className="relative h-0.5 bg-[#F1F5F9] shrink-0">
        <motion.div className="h-full bg-[#2563EB]" animate={{ width: `${pct}%` }} transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }} />
      </div>

      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        <div className="w-full max-w-5xl h-full max-h-[72vh] sm:max-h-[620px] relative">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={cur} custom={dir}
              variants={{ enter: (d: number) => ({ x: d * 30, opacity: 0, scale: 0.98 }), center: { x: 0, opacity: 1, scale: 1 }, exit: (d: number) => ({ x: d * -30, opacity: 0, scale: 0.98 }) }}
              initial="enter" animate="center" exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.8 }}
              className="absolute inset-0 rounded-lg overflow-hidden border border-[#E2E8F0] bg-white"
            >
              {slide && <SlideRouter slide={slide} idx={cur} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
