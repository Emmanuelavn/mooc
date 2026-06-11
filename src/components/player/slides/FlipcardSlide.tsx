'use client'
import { useState } from 'react'
import { Layers2, Sparkles } from 'lucide-react'
import { Slide, FlipcardItem } from '@/lib/types'
import { usePlayerStore } from '@/store/playerStore'
import { parseText, cn, getAccent } from '@/lib/utils'
import { AccentColor } from '@/lib/types'
import SlideShell from './SlideShell'
import GuideWidget from './GuideWidget'

interface Props { slide: Slide; idx: number }

export default function FlipcardSlide({ slide, idx }: Props) {
  const { payload, addScoreForSlide } = usePlayerStore()
  const guide = (payload?.formation as any)?.guide || { emoji: '👨‍💼', nom: 'Guide', role: '' }
  const items = (slide.items as FlipcardItem[]) || []
  const a = getAccent(slide.accent as AccentColor | undefined)
  const [flipped, setFlipped] = useState<Set<number>>(new Set())
  const [guideMsg, setGuideMsg] = useState(slide.guideBub || 'Retournez toutes les cartes !')

  function flip(i: number) { if (flipped.has(i)) return; const next = new Set(flipped).add(i); setFlipped(next); if (next.size >= items.length) { addScoreForSlide(idx, 10); setGuideMsg('<b>Parfait !</b> Toutes les cartes découvertes.') } }
  const allDone = flipped.size >= items.length; const progress = items.length > 0 ? (flipped.size / items.length) * 100 : 0

  return (
    <SlideShell accent={slide.accent} idx={idx} nextDisabled={!allDone} nextBadge={!allDone ? `${flipped.size}/${items.length}` : undefined}>
      <div className="flex flex-col flex-1 min-h-0 overflow-hidden md:flex-row">
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          <div>
            <p className="text-[10px] font-medium text-[#94A3B8] uppercase tracking-wider mb-1.5">Cartes à retourner</p>
            <h2 className="text-[18px] font-semibold text-[#0F172A] leading-tight" dangerouslySetInnerHTML={{ __html: parseText(slide.titre || '') }} />
            {slide.introTxt && <p className="text-[13px] text-[#475569] mt-1.5" dangerouslySetInnerHTML={{ __html: parseText(slide.introTxt) }} />}
          </div>
          <div className="h-1 bg-[#E2E8F0] rounded-full overflow-hidden"><div className="h-full bg-[#2563EB] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {items.map((c, i) => {
              const isFlipped = flipped.has(i)
              return (
                <button key={i} type="button" onClick={() => flip(i)} aria-pressed={isFlipped} aria-label={`Retourner la carte ${i + 1}`} className="relative h-28 cursor-pointer text-left group" style={{ perspective: '800px' }}>
                  <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : '' }}>
                    <div className="absolute inset-0 rounded-md bg-white border border-[#E2E8F0] group-hover:border-[#93C5FD] flex flex-col items-center justify-center gap-1 p-3 text-center transition-colors" style={{ backfaceVisibility: 'hidden' }}>
                      <div className={cn('w-8 h-8 rounded flex items-center justify-center', isFlipped ? 'bg-[#DBEAFE]' : 'bg-[#F1F5F9]')}>{c.em && c.em !== '🃏' ? <span className="text-sm">{c.em}</span> : <Layers2 size={14} className="text-[#94A3B8]" />}</div>
                      <div className="text-[11px] font-medium text-[#0F172A]">{c.recto}</div>
                      <div className="text-[9px] text-[#94A3B8] flex items-center gap-0.5"><Sparkles size={7} /> Cliquez</div>
                    </div>
                    <div className={cn('absolute inset-0 rounded-md flex items-center justify-center p-3 text-center border bg-[#DBEAFE] border-[#93C5FD]')} style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                      <p className="text-[12px] font-medium leading-snug text-[#2563EB]" dangerouslySetInnerHTML={{ __html: parseText(c.verso || '') }} />
                    </div>
                  </div>
                </button>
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
