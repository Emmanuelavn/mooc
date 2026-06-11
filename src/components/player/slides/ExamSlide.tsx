'use client'
import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Clock, Trophy, CheckCircle2, XCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Slide, ExamQuestion, Reponse } from '@/lib/types'
import { usePlayerStore } from '@/store/playerStore'
import { parseText, cn } from '@/lib/utils'
import SlideShell from './SlideShell'
import GuideWidget from './GuideWidget'
import Confetti from '../Confetti'

interface Props { slide: Slide; idx: number }

export default function ExamSlide({ slide, idx }: Props) {
  const { payload, addScoreForSlide } = usePlayerStore()
  const guide = (payload?.formation as any)?.guide || { emoji: '👨‍💼', nom: 'Guide', role: '' }
  const questions: ExamQuestion[] = slide.questions || []
  const [qi, setQi] = useState(0); const [correct, setCorrect] = useState(0); const [answered, setAnswered] = useState(false); const [chosen, setChosen] = useState(-1)
  const [done, setDone] = useState(false); const [unlocked, setUnlocked] = useState(false); const [scored, setScored] = useState(false)
  const [guideMsg, setGuideMsg] = useState(slide.guideBub || 'Évaluation finale ! Donnez le meilleur de vous-même.')
  const [timeLeft, setTimeLeft] = useState(slide.dureeMin && slide.dureeMin > 0 ? slide.dureeMin * 60 : null)
  const [showConfetti, setShowConfetti] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null); const correctRef = useRef(0); const scoredRef = useRef(false)

  function finishExam(c: number) { if (timerRef.current) clearInterval(timerRef.current); if (!scoredRef.current) { scoredRef.current = true; setScored(true); addScoreForSlide(idx, c * 15) }; setDone(true); setUnlocked(true); if (c === questions.length) { setShowConfetti(true); setTimeout(() => setShowConfetti(false), 3000) }; setGuideMsg(c === questions.length ? '<b>Score parfait !</b> Félicitations !' : '<b>Bien joué !</b> Révisez les points manqués.') }
  useEffect(() => { if (timeLeft === null) return; timerRef.current = setInterval(() => { setTimeLeft(t => { if (t === null || t <= 1) { clearInterval(timerRef.current!); finishExam(correctRef.current); return 0 }; return t - 1 }) }, 1000); return () => { if (timerRef.current) clearInterval(timerRef.current) } }, [])
  function pick(r: Reponse, i: number) { if (answered) return; setAnswered(true); setChosen(i); if (r.correct) { correctRef.current += 1; setCorrect(correctRef.current); setGuideMsg('<b>Très bien !</b>') } else setGuideMsg("Lisez l'explication.") }
  function nextQ() { const newQi = qi + 1; if (newQi >= questions.length) finishExam(correctRef.current); else { setQi(newQi); setAnswered(false); setChosen(-1); setGuideMsg(slide.guideBub || 'Évaluation finale !') } }

  const q = questions[qi]; const labels = ['A', 'B', 'C', 'D', 'E']
  const timerDanger = timeLeft !== null && timeLeft <= 30; const timerWarn = timeLeft !== null && timeLeft <= 60 && !timerDanger
  const progress = questions.length > 0 ? ((qi + (answered ? 1 : 0)) / questions.length) * 100 : 0
  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`
  const scorePercent = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0

  return (
    <SlideShell accent={slide.accent} idx={idx} nextDisabled={!unlocked}>
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden md:flex-row relative">
        {showConfetti && <Confetti active={showConfetti} />}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          <p className="text-[10px] font-medium text-[#94A3B8] uppercase tracking-wider mb-1.5">Évaluation finale</p>
          <div className="h-1 bg-[#E2E8F0] rounded-full overflow-hidden"><div className="h-full bg-[#2563EB] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} /></div>
          {!done ? (
            <AnimatePresence mode="wait">
              <motion.div key={qi} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="space-y-3">
                <div className="flex items-center justify-between"><h2 className="text-[18px] font-semibold text-[#0F172A] leading-tight">{q?.q}</h2><span className="text-[11px] font-medium text-[#94A3B8] bg-[#F1F5F9] px-2 py-0.5 rounded">{qi + 1}/{questions.length}</span></div>
                {q?.d && <p className="text-[12px] text-[#475569]" dangerouslySetInnerHTML={{ __html: parseText(q.d) }} />}
                <div className="space-y-2">
                  {(q?.reponses || []).map((r, i) => {
                    let style = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#93C5FD] hover:bg-[#DBEAFE]/30'
                    if (answered) { if (r.correct) style = 'bg-[#D1FAE5] border-[#6EE7B7] text-[#059669] ring-1 ring-[#6EE7B7]/20'; else if (i === chosen) style = 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626] anim-shake'; else style = 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8] opacity-50' }
                    return (
                      <button key={i} type="button" onClick={() => pick(r, i)} disabled={answered}
                        className={cn('w-full flex items-center gap-3 px-3.5 py-3 rounded-md border transition-colors text-left', answered ? 'cursor-default' : 'cursor-pointer', style)}>
                        <div className={cn('w-6 h-6 rounded flex items-center justify-center text-[10px] font-semibold shrink-0 border', answered && r.correct ? 'bg-[#D1FAE5] border-[#6EE7B7] text-[#059669]' : answered && i === chosen ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626]' : 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8]')}>{labels[i]}</div>
                        <span className="text-[13px] flex-1" dangerouslySetInnerHTML={{ __html: parseText(r.texte) }} />
                        {answered && r.correct && <CheckCircle2 size={15} className="text-[#059669]" />}
                        {answered && i === chosen && !r.correct && <XCircle size={15} className="text-[#DC2626]" />}
                      </button>
                    )
                  })}
                </div>
                {answered && (
                  <div className="space-y-2.5">
                    {q?.reponses[chosen] && <div role="status" className={cn('px-3.5 py-3 rounded-md text-[12px] border', q.reponses[chosen].correct ? 'bg-[#D1FAE5] border-[#6EE7B7] text-[#059669]' : 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626]')}>{q.reponses[chosen].correct ? '🎉  ' : '💡  '}{q.reponses[chosen].feedback || (q.reponses[chosen].correct ? 'Bonne réponse !' : 'Incorrect — la bonne réponse est en vert.')}</div>}
                    <button onClick={nextQ} className="flex items-center gap-2 px-4 h-9 rounded-md text-[13px] font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors">{qi >= questions.length - 1 ? 'Voir mes résultats' : 'Question suivante'} <ChevronRight size={14} /></button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="space-y-3">
              <div className="text-center py-3"><Trophy size={40} className={cn('mx-auto mb-2', scorePercent === 100 ? 'text-[#B45309]' : 'text-[#2563EB]')} /><h3 className="text-[20px] font-semibold text-[#0F172A]">{scorePercent === 100 ? 'Score parfait !' : scorePercent >= 70 ? 'Bien joué !' : 'Continuez vos efforts !'}</h3></div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-[#DBEAFE] border border-[#93C5FD] rounded-md p-3 text-center"><div className={cn('text-[28px] font-bold', correct === questions.length ? 'text-[#059669]' : 'text-[#2563EB]')}>{correct}/{questions.length}</div><div className="text-[10px] text-[#94A3B8] mt-0.5">Bonnes réponses</div></div>
                <div className="bg-[#D1FAE5] border border-[#6EE7B7] rounded-md p-3 text-center"><div className="text-[28px] font-bold text-[#059669]">{correct * 15}</div><div className="text-[10px] text-[#94A3B8] mt-0.5">Points gagnés</div></div>
              </div>
              <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded-md p-3 text-center"><div className={cn('text-[24px] font-bold', scorePercent >= 70 ? 'text-[#059669]' : 'text-[#B45309]')}>{scorePercent}%</div><div className="text-[10px] text-[#94A3B8] mt-0.5">Score final</div></div>
            </motion.div>
          )}
        </div>
        <div className="w-full md:w-52 shrink-0 border-t md:border-t-0 md:border-l border-[#E2E8F0] bg-[#F1F5F9] p-4 flex flex-col gap-2.5">
          <div className="bg-[#DBEAFE] border border-[#93C5FD] rounded-md p-2.5 text-center"><div className="text-[20px] font-bold text-[#2563EB]">{done ? questions.length : qi + 1}/{questions.length}</div><div className="text-[10px] text-[#94A3B8] mt-0.5">Questions</div></div>
          {timeLeft !== null && (
            <div className={cn('border rounded-md p-2.5 text-center', timerDanger ? 'bg-[#FEE2E2] border-[#FCA5A5]' : timerWarn ? 'bg-[#FEF3C7] border-[#FCD34D]' : 'bg-[#D1FAE5] border-[#6EE7B7]')}>
              <div className={cn('text-[20px] font-bold font-mono', timerDanger ? 'text-[#DC2626] animate-pulse' : timerWarn ? 'text-[#B45309]' : 'text-[#059669]')}>{formatTime(timeLeft)}</div>
              <div className="text-[10px] text-[#94A3B8] mt-0.5 flex items-center justify-center gap-1"><Clock size={10} /> Temps restant</div>
            </div>
          )}
          <GuideWidget emoji={guide.emoji} nom={guide.nom} role={guide.role} message={guideMsg} />
        </div>
      </div>
    </SlideShell>
  )
}
