'use client'
import { motion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { Slide } from '@/lib/types'
import { usePlayerStore } from '@/store/playerStore'
import { parseText } from '@/lib/utils'
import SlideShell from './SlideShell'

interface Props { slide: Slide; idx: number }

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }

export default function HeroSlide({ slide, idx }: Props) {
  const { payload } = usePlayerStore()
  const guide = (payload?.formation as any)?.guide || { emoji: '🎓', nom: 'Guide', role: '' }
  const titleHtml = slide.heroHighlight ? (slide.titre || '').replace(slide.heroHighlight, `<span class="text-[#2563EB]">${slide.heroHighlight}</span>`) : (slide.titre || '')
  const badges = payload?.formation?.badges || []

  return (
    <SlideShell accent={slide.accent} idx={idx}>
      <div className="flex-1 overflow-y-auto">
        <motion.div className="flex flex-col items-center justify-center min-h-full px-8 py-10 gap-4 text-center w-full" variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="w-full max-w-xs h-32 rounded-lg bg-[#DBEAFE] border border-[#93C5FD] flex items-center justify-center">
            <div className="w-14 h-14 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center shadow-sm">
              <GraduationCap size={28} className="text-[#2563EB]" />
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="space-y-2">
            {(payload?.formation?.sousTitre) && <p className="text-[10px] font-medium text-[#94A3B8] uppercase tracking-[0.15em]">{payload.formation.sousTitre}</p>}
            <h1 className="text-[26px] font-bold text-[#0F172A] leading-tight tracking-tight" dangerouslySetInnerHTML={{ __html: titleHtml }} />
            {slide.heroDesc && <p className="text-[14px] text-[#475569] leading-relaxed max-w-sm mx-auto" dangerouslySetInnerHTML={{ __html: parseText(slide.heroDesc) }} />}
            {badges.length > 0 && (
              <div className="flex flex-wrap gap-1.5 justify-center pt-2">
                {badges.map((b: string, i: number) => (
                  <span key={i} className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium border border-[#E2E8F0] text-[#475569] bg-[#F1F5F9]">
                    <Sparkles size={10} className="text-[#94A3B8]" />{b}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div variants={fadeUp} className="w-full max-w-sm">
            <div className="flex items-end gap-2 text-left">
              <div className="w-8 h-8 rounded bg-[#DBEAFE] flex items-center justify-center text-sm shrink-0">{guide.emoji || '🎓'}</div>
              <div>
                <div className="text-[9px] font-medium text-[#94A3B8] uppercase tracking-wider mb-0.5">{guide.nom}{guide.role ? ` · ${guide.role}` : ''}</div>
                <div className="bg-[#F1F5F9] rounded rounded-bl-none px-3 py-2 text-[12px] text-[#475569] leading-relaxed">{slide.guideBub || 'Bienvenue ! Cette formation va vous guider pas à pas.'}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SlideShell>
  )
}
