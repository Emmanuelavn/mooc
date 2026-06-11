'use client'
import { useState } from 'react'
import { ChevronRight, Hash, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Slide, AccordionItem } from '@/lib/types'
import { usePlayerStore } from '@/store/playerStore'
import { parseText, cn } from '@/lib/utils'
import SlideShell from './SlideShell'
import GuideWidget from './GuideWidget'

interface Props { slide: Slide; idx: number }

export default function AccordionSlide({ slide, idx }: Props) {
  const { payload, addScoreForSlide } = usePlayerStore()
  const guide = (payload?.formation as any)?.guide || { emoji: '👨‍💼', nom: 'Guide', role: '' }
  const items = (slide.items as AccordionItem[]) || []
  const [opened, setOpened] = useState<Set<number>>(new Set())
  const [guideMsg, setGuideMsg] = useState(slide.guideBub || 'Explorez chaque section !')

  function open(i: number) { if (opened.has(i)) return; const next = new Set(opened).add(i); setOpened(next); if (next.size >= items.length) { addScoreForSlide(idx, 10); setGuideMsg('<b>Excellent !</b> Tout exploré.') } else setGuideMsg(`Continuez ! <b>${items.length - next.size}</b> section${items.length - next.size > 1 ? 's' : ''} restante${items.length - next.size > 1 ? 's' : ''}.`) }
  const allDone = opened.size >= items.length; const progress = items.length > 0 ? (opened.size / items.length) * 100 : 0

  return (
    <SlideShell accent={slide.accent} idx={idx} nextDisabled={!allDone} nextBadge={!allDone ? `${opened.size}/${items.length}` : undefined}>
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden md:flex-row">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          <div>
            <p className="text-[10px] font-medium text-[#94A3B8] uppercase tracking-wider mb-1.5">Exploration</p>
            <h2 className="text-[18px] font-semibold text-[#0F172A] leading-tight" dangerouslySetInnerHTML={{ __html: parseText(slide.titre || '') }} />
            {slide.introTxt && <p className="text-[13px] text-[#475569] mt-1.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseText(slide.introTxt) }} />}
          </div>
          <div className="h-1 bg-[#E2E8F0] rounded-full overflow-hidden"><div className="h-full bg-[#2563EB] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} /></div>
          <div className="space-y-2">
            {items.map((it, i) => {
              const isOpen = opened.has(i)
              return (
                <div key={i} className={cn('rounded-md border transition-colors overflow-hidden', isOpen ? 'border-[#93C5FD] bg-[#DBEAFE]/20' : 'border-[#E2E8F0] bg-white hover:border-[#93C5FD]')}>
                  <button type="button" onClick={() => open(i)} aria-expanded={isOpen} className="w-full flex items-center gap-2.5 px-3.5 py-3 text-left">
                    <div className={cn('w-8 h-8 rounded flex items-center justify-center shrink-0 transition-colors', isOpen ? 'bg-[#DBEAFE] text-[#2563EB]' : 'bg-[#F1F5F9] text-[#94A3B8]')}>
                      {isOpen ? <CheckCircle2 size={14} /> : it.em && it.em !== '📌' ? <span className="text-sm">{it.em}</span> : <Hash size={13} />}
                    </div>
                    <span className={cn('flex-1 text-[13px] font-medium', isOpen ? 'text-[#2563EB]' : 'text-[#0F172A]')}>{it.titre}</span>
                    <ChevronRight size={14} className={cn('transition-transform duration-200', isOpen ? 'rotate-90 text-[#2563EB]' : 'text-[#94A3B8]')} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="overflow-hidden">
                        <div className="px-3.5 pb-3.5 border-t border-[#DBEAFE]"><p className="text-[13px] text-[#475569] leading-relaxed mt-2.5" dangerouslySetInnerHTML={{ __html: parseText(it.contenu || '') }} /></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
        <div className="w-full md:w-52 shrink-0 border-t md:border-t-0 md:border-l border-[#E2E8F0] bg-[#F1F5F9] p-4 flex flex-col justify-end">
          <GuideWidget emoji={guide.emoji} nom={guide.nom} role={guide.role} message={guideMsg} />
        </div>
      </div>
    </SlideShell>
  )
}
