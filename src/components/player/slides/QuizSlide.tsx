'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Slide, Reponse } from '@/lib/types'
import { usePlayerStore } from '@/store/playerStore'
import { parseText, cn } from '@/lib/utils'
import SlideShell from './SlideShell'
import GuideWidget from './GuideWidget'
import Confetti from '../Confetti'

interface Props { slide: Slide; idx: number }

export default function QuizSlide({ slide, idx }: Props) {
  const { payload, addScoreForSlide } = usePlayerStore()
  const guide = (payload?.formation as any)?.guide || { emoji: '👨‍💼', nom: 'Guide', role: '' }
  const reponses: Reponse[] = slide.reponses || []
  const pts = slide.points || 20
  const [answered, setAnswered] = useState(false); const [chosen, setChosen] = useState(-1)
  const [guideMsg, setGuideMsg] = useState(slide.guideBub || 'À vous de jouer !')
  const [showConfetti, setShowConfetti] = useState(false)

  function pick(r: Reponse, i: number) { if (answered) return; setAnswered(true); setChosen(i); if (r.correct) { addScoreForSlide(idx, pts); setGuideMsg('<b>Excellent !</b> Bonne réponse.'); setShowConfetti(true); setTimeout(() => setShowConfetti(false), 2000) } else setGuideMsg('Pas tout à fait. La bonne réponse est en vert.') }

  const labels = ['A', 'B', 'C', 'D', 'E']; const fb = chosen >= 0 ? reponses[chosen] : null; const isCorrect = fb?.correct

  return (
    <SlideShell accent={slide.accent} idx={idx} nextDisabled={!answered}>
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden md:flex-row relative">
        <Confetti active={showConfetti} />
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          <div>
            <p className="text-[10px] font-medium text-[#94A3B8] uppercase tracking-wider mb-1.5">{slide.type === 'scenario' ? 'Mise en situation' : 'Quiz'}</p>
            <h2 className="text-[18px] font-semibold text-[#0F172A] leading-tight" dangerouslySetInnerHTML={{ __html: parseText(slide.titre || '') }} />
            {slide.question && <p className="text-[13px] text-[#475569] mt-1.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseText(slide.question) }} />}
          </div>
          <div className="space-y-2">
            {reponses.map((r, i) => {
              let cls = 'border-[#E2E8F0] bg-white hover:border-[#93C5FD] hover:bg-[#DBEAFE]/30 cursor-pointer'
              if (answered) { if (r.correct) cls = 'border-[#6EE7B7] bg-[#D1FAE5] cursor-default ring-1 ring-[#6EE7B7]/30'; else if (i === chosen) cls = 'border-[#FCA5A5] bg-[#FEE2E2] cursor-default anim-shake'; else cls = 'border-[#E2E8F0] bg-[#F1F5F9] cursor-default opacity-50' }
              return (
                <button key={i} type="button" onClick={() => pick(r, i)} disabled={answered} className={cn('w-full flex items-center gap-3 px-3.5 py-3 rounded-md border transition-all text-left', cls)}>
                  <div className={cn('w-7 h-7 rounded flex items-center justify-center text-[11px] font-semibold shrink-0 border', answered && r.correct ? 'bg-[#D1FAE5] border-[#6EE7B7] text-[#059669]' : answered && i === chosen ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626]' : 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8]')}>{labels[i]}</div>
                  <span className="text-[13px] text-[#0F172A] leading-snug flex-1" dangerouslySetInnerHTML={{ __html: parseText(r.texte) }} />
                  {answered && r.correct && <span className="text-[#059669] text-sm">✓</span>}
                  {answered && i === chosen && !r.correct && <span className="text-[#DC2626] text-sm">✗</span>}
                </button>
              )
            })}
          </div>
          <AnimatePresence>
            {fb && (
              <motion.div initial={{ opacity: 0, height: 0, scale: 0.95 }} animate={{ opacity: 1, height: 'auto', scale: 1 }} exit={{ opacity: 0, height: 0, scale: 0.95 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }} className={cn('px-3.5 py-3 rounded-md text-[13px] leading-relaxed font-medium overflow-hidden border', isCorrect ? 'bg-[#D1FAE5] border-[#6EE7B7] text-[#059669]' : 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626]')}>
                {isCorrect ? '🎉 ' : '💡 '}{fb.feedback || (isCorrect ? 'Bonne réponse !' : 'Pas tout à fait.')}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="w-full md:w-52 shrink-0 border-t md:border-t-0 md:border-l border-[#E2E8F0] bg-[#F1F5F9] p-4 flex flex-col gap-3 justify-end">
          <div className="bg-[#DBEAFE] border border-[#93C5FD] rounded-md p-3 text-center"><div className="text-[24px] font-bold text-[#2563EB]">+{pts}</div><div className="text-[10px] text-[#94A3B8] mt-0.5">Points si bonne réponse</div></div>
          <GuideWidget emoji={guide.emoji} nom={guide.nom} role={guide.role} message={guideMsg} />
        </div>
      </div>
    </SlideShell>
  )
}
