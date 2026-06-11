'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Bookmark, Sparkles } from 'lucide-react'
import { Slide, BulletItem } from '@/lib/types'
import { usePlayerStore } from '@/store/playerStore'
import { parseText } from '@/lib/utils'
import SlideShell from './SlideShell'
import GuideWidget from './GuideWidget'

interface Props { slide: Slide; idx: number; type?: 'bullets' | 'recap' }

const itemVariant = { hidden: { opacity: 0, x: -12, scale: 0.97 }, show: { opacity: 1, x: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } } }

export default function BulletsSlide({ slide, idx, type = 'bullets' }: Props) {
  const { payload, addScoreForSlide } = usePlayerStore()
  const guide = (payload?.formation as any)?.guide || { emoji: '👨‍💼', nom: 'Guide', role: '' }
  const items = (slide.items as BulletItem[]) || []
  const [visible, setVisible] = useState<number[]>([])
  const [unlocked, setUnlocked] = useState(false)
  const [guideMsg, setGuideMsg] = useState(slide.guideBub || (type === 'bullets' ? 'Lisez bien chaque point !' : 'Consolidons avant de continuer.'))
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(items.map((_, i) => i)); addScoreForSlide(idx, 5); setUnlocked(true); setGuideMsg(type === 'bullets' ? 'Bien lu ! Passons à la suite.' : '<b>Bien retenu !</b> Vous êtes prêt·e.'); return }
    items.forEach((_, i) => { timers.current.push(setTimeout(() => setVisible(v => [...v, i]), i * 300 + 100)) })
    timers.current.push(setTimeout(() => { addScoreForSlide(idx, 5); setUnlocked(true); setGuideMsg(type === 'bullets' ? 'Bien lu ! Passons à la suite.' : '<b>Bien retenu !</b> Vous êtes prêt·e.') }, items.length * 300 + 400))
    return () => timers.current.forEach(clearTimeout)
  }, [])

  const progress = items.length > 0 ? (visible.length / items.length) * 100 : 0

  return (
    <SlideShell accent={slide.accent} idx={idx} nextDisabled={!unlocked}>
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden md:flex-row">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3 flex flex-col justify-center">
          <div>
            <p className="text-[10px] font-medium text-[#94A3B8] uppercase tracking-wider mb-1.5">{type === 'bullets' ? 'Points clés' : 'Récapitulatif'}</p>
            <h2 className="text-[18px] font-semibold text-[#0F172A] leading-tight" dangerouslySetInnerHTML={{ __html: parseText(slide.titre || '') }} />
            {slide.introTxt && <p className="text-[13px] text-[#475569] mt-1.5" dangerouslySetInnerHTML={{ __html: parseText(slide.introTxt) }} />}
          </div>
          <div className="h-1 bg-[#E2E8F0] rounded-full overflow-hidden">
            <motion.div className="h-full bg-[#2563EB] rounded-full" animate={{ width: `${progress}%` }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} />
          </div>
          <div className="space-y-2">
            {items.map((it, i) => (
              <motion.div key={i} variants={itemVariant} initial="hidden" animate={visible.includes(i) ? 'show' : 'hidden'} className="flex items-start gap-2.5 p-2.5 rounded-md bg-[#F1F5F9] border border-[#F1F5F9]">
                <div className="w-7 h-7 rounded bg-[#DBEAFE] flex items-center justify-center shrink-0 mt-0.5">
                  {it.em && it.em !== '✅' && it.em !== '📌' ? <span className="text-sm">{it.em}</span> : type === 'bullets' ? <CheckCircle2 size={14} className="text-[#2563EB]" /> : <Bookmark size={14} className="text-[#2563EB]" />}
                </div>
                <p className="text-[13px] text-[#475569] leading-relaxed pt-1 flex-1" dangerouslySetInnerHTML={{ __html: parseText(it.texte || '') }} />
              </motion.div>
            ))}
          </div>
          {unlocked && (
            <div className="flex items-center gap-2 text-[#059669] bg-[#D1FAE5] border border-[#6EE7B7] rounded-md px-3 py-2">
              <Sparkles size={13} /><span className="text-[12px] font-medium">+5 points — Bien joué !</span>
            </div>
          )}
        </div>
        <div className="w-full md:w-52 shrink-0 border-t md:border-t-0 md:border-l border-[#E2E8F0] bg-[#F1F5F9] p-4 flex flex-col justify-end">
          <GuideWidget emoji={guide.emoji} nom={guide.nom} role={guide.role} message={guideMsg} visible={unlocked} />
        </div>
      </div>
    </SlideShell>
  )
}
