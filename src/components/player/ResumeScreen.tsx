'use client'
import { motion } from 'framer-motion'
import { usePlayerStore } from '@/store/playerStore'
import { GraduationCap, Play, RotateCcw, BookOpen, Star } from 'lucide-react'
import { PLATFORM } from '@/lib/config'

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function ResumeScreen() {
  const { payload, cur, score, maxScore, resumeFormation, restartFormation } = usePlayerStore()
  if (!payload) return null

  const f = payload.formation
  const n = payload.slides.length
  const progress = Math.round((cur / Math.max(n - 1, 1)) * 100)
  const hasScore = maxScore > 0

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col selection:bg-primary/30">

      {/* Header */}
      <header className="relative h-14 flex items-center px-6 border-b border-white/[0.06] shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <GraduationCap size={16} className="text-white" />
          </div>
          <span className="font-bold text-[14px] text-white tracking-tight">{PLATFORM.shortName}</span>
          <span className="text-[11px] text-white/30 font-medium tracking-widest uppercase">LMS</span>
        </div>
      </header>

      {/* Content */}
      <div className="relative flex-1 flex items-center justify-center px-5 py-12">
        <motion.div
          className="w-full max-w-[420px] space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          {/* Icon */}
          <motion.div className="flex justify-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'tween', duration: 0.4, ease, delay: 0.1 }}
          >
            <div className="w-20 h-20 bg-primary-light border border-primary-border/40 rounded-2xl flex items-center justify-center">
              <BookOpen size={32} className="text-primary" />
            </div>
          </motion.div>

          {/* Text */}
          <div className="text-center">
            <p className="text-[11px] font-semibold text-white/30 uppercase tracking-[0.2em] mb-2">
              Progression sauvegardée
            </p>
            <h2 className="text-[26px] font-extrabold text-white tracking-tight leading-tight">
              Reprendre<br />
              <span className="text-primary">
                {f.titre || 'votre formation'}
              </span>
            </h2>
          </div>

          {/* Card info */}
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-5 space-y-4">
            {/* Progress bar */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-white/40 font-medium">Progression</span>
                <span className="text-[11px] font-bold text-white/60 font-mono">
                  {String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </span>
              </div>
              <div className="h-2 bg-white/[0.08] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease, delay: 0.2 }}
                />
              </div>
              <p className="text-[11px] text-white/30 mt-1.5">{progress}% complété</p>
            </div>

            {/* Score */}
            {hasScore && (
              <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-md px-3.5 py-3">
                <Star size={14} className="text-primary shrink-0" fill="currentColor" />
                <span className="text-[14px] font-bold text-primary">
                  {score} pt
                </span>
                <span className="text-[11px] text-white/30 ml-auto">sur {maxScore} pts max</span>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <motion.button
              onClick={resumeFormation}
              aria-label="Reprendre la formation"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="flex-1 flex items-center justify-center gap-2 h-12 rounded-md text-[14px] font-bold bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
            >
              <Play size={15} fill="currentColor" /> Reprendre
            </motion.button>
            <button
              onClick={restartFormation}
              aria-label="Recommencer depuis le début"
              className="flex items-center justify-center gap-2 h-12 px-4 rounded-md text-[13px] font-medium border border-white/[0.08] text-white/50 hover:text-white/80 hover:bg-white/[0.04] hover:border-white/15 transition-colors"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          <p className="text-center text-[11px] text-white/20">
            Le bouton Recommencer repart du slide 1 et remet le score à zéro.
          </p>

        </motion.div>
      </div>
    </div>
  )
}