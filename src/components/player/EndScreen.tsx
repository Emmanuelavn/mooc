'use client'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { usePlayerStore } from '@/store/playerStore'
import { useCountUp } from '@/hooks/useCountUp'
import { formatDate } from '@/lib/dateUtils'
import { cn } from '@/lib/utils'
import { GraduationCap, Printer, RotateCcw, Trophy, BookOpen, CheckCircle2, XCircle, Sparkles } from 'lucide-react'
import Confetti from './Confetti'
import { PLATFORM } from '@/lib/config'
import { getFormationAnalytics, formatDuration } from '@/hooks/use-analytics'

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function EndScreen() {
  const { payload, score, maxScore, reset } = usePlayerStore()
  const [showConfetti, setShowConfetti] = useState(false)
  const today = useMemo(() => Date.now(), [])

  const animScore = useCountUp(score, 1000)
  const rawPct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 100
  const animPct = useCountUp(rawPct, 1200)

  const f = payload?.formation
  const hasScoring = maxScore > 0
  const seuil = f?.seuil || 70
  const reussi = hasScoring ? rawPct >= seuil : true

  useEffect(() => {
    if (reussi && payload) {
      const t = setTimeout(() => setShowConfetti(true), 400)
      return () => clearTimeout(t)
    }
  }, [reussi, payload])

  if (!payload || !f) return null

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col selection:bg-primary/30 relative">
      <Confetti active={showConfetti} />

      {/* Header */}
      <header className="relative h-14 flex items-center justify-between px-6 border-b border-white/[0.06] shrink-0 no-print">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <GraduationCap size={16} className="text-white" />
          </div>
          <span className="font-bold text-[14px] text-white tracking-tight">{PLATFORM.shortName}</span>
          <span className="text-[11px] text-white/30 font-medium tracking-widest uppercase">LMS</span>
        </div>
        <div className="flex gap-2 no-print">
          <button
            onClick={() => window.print()}
            aria-label="Imprimer l'attestation"
            className="flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium border border-white/[0.08] text-white/40 hover:text-white/70 hover:bg-white/[0.04] hover:border-white/15 transition-colors"
          >
            <Printer size={13} /> Imprimer
          </button>
          <button
            onClick={reset}
            aria-label="Autre formation"
            className="flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium border border-white/[0.08] text-white/40 hover:text-white/70 hover:bg-white/[0.04] hover:border-white/15 transition-colors"
          >
            <RotateCcw size={13} /> Autre formation
          </button>
        </div>
      </header>

      <div className="relative flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[440px] space-y-6">

          {/* Trophy icon */}
          <motion.div
            className="flex justify-center"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'tween', duration: 0.5, ease, delay: 0.1 }}
          >
            <div className={cn(
              'w-24 h-24 rounded-2xl flex items-center justify-center',
              reussi
                ? 'bg-primary-light border border-primary-border/40'
                : 'bg-white/[0.06] border border-white/10'
            )}>
              {reussi
                ? <Trophy size={40} className="text-primary" />
                : <BookOpen size={40} className="text-white/40" />
              }
            </div>
          </motion.div>

          {/* Title + score */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.25 }}
          >
            <h1 className="text-[30px] font-extrabold text-white tracking-tight">
              {!hasScoring ? 'Complété !' : reussi ? 'Félicitations !' : 'Formation terminée'}
            </h1>

            {hasScoring && (
              <div className="mt-4 space-y-2">
                <p className="text-[16px] font-bold">
                  <span className={reussi ? 'text-primary' : 'text-amber-400'}>{animScore} pt</span>
                  <span className="text-white/30 font-normal mx-1.5">/</span>
                  <span className="text-white/50">{maxScore} pt</span>
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className={cn(
                    'text-[14px] font-bold px-3.5 py-1.5 rounded-full',
                    reussi
                      ? 'bg-primary/15 text-primary border border-primary/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/15'
                  )}>
                    {animPct}%
                  </span>
                  {reussi
                    ? <span className="flex items-center gap-1 text-[12px] text-success"><CheckCircle2 size={13} /> Seuil de {seuil}% atteint</span>
                    : <span className="flex items-center gap-1 text-[12px] text-white/30"><XCircle size={13} /> Seuil requis : {seuil}%</span>
                  }
                </div>
              </div>
            )}
          </motion.div>

          {/* Stats de session */}
          {(() => {
            const analytics = f ? getFormationAnalytics(f.id) : null
            if (!analytics) return null
            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="grid grid-cols-3 gap-3"
              >
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-center">
                  <div className="text-[16px] font-bold text-white">{analytics.totalSessions}</div>
                  <div className="text-[10px] text-white/40 mt-0.5">Sessions</div>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-center">
                  <div className="text-[16px] font-bold text-white">{formatDuration(analytics.totalTimeSpent)}</div>
                  <div className="text-[10px] text-white/40 mt-0.5">Temps total</div>
                </div>
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-center">
                  <div className="text-[16px] font-bold text-white">{analytics.bestScore}/{analytics.maxScore}</div>
                  <div className="text-[10px] text-white/40 mt-0.5">Meilleur score</div>
                </div>
              </motion.div>
            )
          })()}

          {/* Attestation */}
          <motion.div
            id="cert-content"
            className="bg-white rounded-lg overflow-hidden shadow-2xl shadow-black/50 relative"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'tween', duration: 0.5, ease, delay: 0.4 }}
          >
            {/* Decorative border */}
            <div className={cn(
              'absolute inset-2 border-2 rounded-lg pointer-events-none',
              reussi ? 'border-primary/20' : 'border-slate-200'
            )} />
            <div className={cn(
              'absolute inset-3 border pointer-events-none',
              reussi ? 'border-primary/10' : 'border-slate-100'
            )} />
            
            {/* Color band */}
            <div className={cn(
              'h-3 relative',
              reussi ? 'bg-primary' : 'bg-slate-300'
            )} />

            <div className="px-8 py-6 relative">
              {/* Header */}
              <div className="text-center mb-5">
                <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">
                  <span className={cn('w-8 h-px', reussi ? 'bg-primary/30' : 'bg-slate-300')} />
                  <span>{reussi ? 'Certificate of Achievement' : 'Certificate of Completion'}</span>
                  <span className={cn('w-8 h-px', reussi ? 'bg-primary/30' : 'bg-slate-300')} />
                </div>
                <h2 className={cn(
                  'text-[20px] font-bold tracking-tight',
                  reussi ? 'text-primary' : 'text-slate-700'
                )}>
                  {reussi ? 'Attestation de Réussite' : 'Attestation de Participation'}
                </h2>
              </div>

              {/* Content */}
              <div className="text-center space-y-3">
                <p className="text-[12px] text-slate-500">Il est certifié que</p>
                <div className="h-px w-32 mx-auto bg-slate-200" />
                
                <div className="py-2">
                  <div className="text-[18px] font-extrabold text-slate-900 leading-snug">
                    {f.guide?.emoji && <span className="mr-1.5">{f.guide.emoji}</span>}
                    {f.titre || 'Formation'}
                  </div>
                  {f.sousTitre && (
                    <div className="text-[12px] text-slate-400 mt-1 italic">{f.sousTitre}</div>
                  )}
                </div>

                <div className="h-px w-32 mx-auto bg-slate-200" />
                <p className="text-[12px] text-slate-500">a complété avec succès la formation</p>
              </div>

              {/* Score details */}
              <div className="mt-5 flex items-center justify-center gap-4">
                {hasScoring && (
                  <div className={cn(
                    'text-center px-4 py-2 rounded-lg border',
                    reussi ? 'bg-primary-light border-primary-border/40' : 'bg-amber-50 border-amber-100'
                  )}>
                    <div className={cn('text-[20px] font-bold', reussi ? 'text-primary' : 'text-amber-700')}>
                      {animPct}%
                    </div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-wider">Score</div>
                  </div>
                )}
                <div className="text-center px-4 py-2 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="text-[20px] font-bold text-slate-700">{payload.slides.length}</div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-wider">Slides</div>
                </div>
                {hasScoring && (
                  <div className="text-center px-4 py-2 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="text-[20px] font-bold text-slate-700">{animScore}</div>
                    <div className="text-[9px] text-slate-500 uppercase tracking-wider">Points</div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Délivré par</div>
                  <div className="text-[12px] font-semibold text-slate-700">{PLATFORM.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Date</div>
                  <div className="text-[12px] font-semibold text-slate-700">{formatDate(today)}</div>
                </div>
              </div>

              {/* Seal */}
              {reussi && (
                <div className="absolute top-6 right-6 w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-lg rotate-12">
                  <div className="w-11 h-11 rounded-full border-2 border-white/30 flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-white" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex gap-3 no-print"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease, delay: 0.65 }}
          >
            <button
              onClick={() => window.print()}
              aria-label="Imprimer ou exporter en PDF"
              className="flex-1 flex items-center justify-center gap-2 h-12 rounded-md text-[13px] font-bold bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
            >
              <Printer size={14} /> Imprimer / PDF
            </button>
            <button
              onClick={reset}
              aria-label="Recommencer"
              className="flex items-center justify-center gap-2 h-12 px-4 rounded-md text-[13px] font-medium border border-white/[0.08] text-white/50 hover:text-white/80 hover:bg-white/[0.04] hover:border-white/15 transition-colors"
            >
              <RotateCcw size={14} />
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  )
}