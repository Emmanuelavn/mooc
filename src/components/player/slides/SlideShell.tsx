'use client'
import React from 'react'
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'
import { usePlayerStore } from '@/store/playerStore'
import { AccentColor } from '@/lib/types'
import { cn } from '@/lib/utils'

interface Props { accent?: AccentColor; children: React.ReactNode; idx: number; onNext?: () => void; nextLabel?: string; nextDisabled?: boolean; nextId?: string; nextBadge?: string }

export default function SlideShell({ children, idx, onNext, nextLabel, nextDisabled, nextId, nextBadge }: Props) {
  const { payload, goTo, showEnd } = usePlayerStore()
  const n = payload?.slides.length || 1

  function handleNext() { if (onNext) { onNext(); return }; if (idx === n - 1) showEnd(); else goTo(idx + 1) }
  function handlePrev() { goTo(idx - 1) }
  const isLast = idx === n - 1

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-1 overflow-hidden flex min-h-0">{children}</div>
      <div className="h-12 border-t border-[#E2E8F0] bg-[#F1F5F9] flex items-center justify-between px-4 shrink-0">
        {n <= 12 ? (
          <div className="flex gap-1 items-center">
            {Array.from({ length: n }).map((_, i) => (
              <button key={i} onClick={() => goTo(i)} aria-label={`Aller à la slide ${i + 1}`}
                className={cn('rounded-full transition-all duration-200 cursor-pointer', i < idx ? 'w-1.5 h-1.5 bg-[#2563EB]/40 hover:bg-[#2563EB]/60' : i === idx ? 'w-5 h-1.5 bg-[#2563EB]' : 'w-1.5 h-1.5 bg-[#E2E8F0] hover:bg-[#CBD5E1]')} />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <div className="w-24 h-1 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div className="h-full bg-[#2563EB] rounded-full transition-all duration-300" style={{ width: `${Math.round((idx / (n - 1)) * 100)}%` }} />
            </div>
            <span className="text-[11px] text-[#94A3B8] font-mono">{String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          </div>
        )}
        <div className="flex gap-1.5">
          {idx > 0 && (
            <button onClick={handlePrev} aria-label="Slide précédente" className="flex items-center gap-1 px-3 h-7 rounded text-[12px] font-medium border border-[#E2E8F0] text-[#475569] hover:bg-white transition-colors">
              <ChevronLeft size={13} /> Retour
            </button>
          )}
          <button id={nextId} onClick={handleNext} disabled={nextDisabled} aria-label="Slide suivante"
            className={cn('flex items-center gap-1.5 px-3.5 h-7 rounded text-[12px] font-medium transition-colors', nextDisabled ? 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed border border-[#E2E8F0]' : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]')}>
            {nextBadge && !isLast && <span className="text-[9px] bg-white/20 px-1.5 py-0.5 rounded font-bold">{nextBadge}</span>}
            {nextLabel || (isLast ? <><CheckCircle2 size={13} /> Terminer</> : <>Suivant <ChevronRight size={13} /></>)}
          </button>
        </div>
      </div>
    </div>
  )
}
