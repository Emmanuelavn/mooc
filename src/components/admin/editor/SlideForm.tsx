'use client'
import { Formation, SLIDE_TYPES } from '@/lib/types'
import SlideTypeIcon from '@/components/SlideTypeIcon'
import HeroForm from './forms/HeroForm'
import AccordionForm from './forms/AccordionForm'
import FlipcardForm from './forms/FlipcardForm'
import QuizForm from './forms/QuizForm'
import BulletsForm from './forms/BulletsForm'
import ExamForm from './forms/ExamForm'

interface Props { formation: Formation; slideIdx: number }

export default function SlideForm({ formation, slideIdx }: Props) {
  const slide = formation.slides[slideIdx]
  if (!slide) return null
  const typeInfo = SLIDE_TYPES.find(t => t.id === slide.type)

  return (
    <div className="h-full flex flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 shrink-0 bg-white">
        <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
          <SlideTypeIcon icon={typeInfo?.icon || 'Monitor'} size={16} className="text-slate-600" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-bold text-slate-900">{typeInfo?.name || slide.type}</span>
            <span className="text-[11px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Slide {slideIdx + 1}</span>
          </div>
          <div className="text-[11px] text-slate-400">{typeInfo?.desc}</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5 bg-slate-50">
        <div className="max-w-2xl">
          {slide.type === 'hero' && <HeroForm slide={slide} idx={slideIdx} />}
          {slide.type === 'accordion' && <AccordionForm slide={slide} idx={slideIdx} />}
          {slide.type === 'flipcard' && <FlipcardForm slide={slide} idx={slideIdx} />}
          {(slide.type === 'quiz' || slide.type === 'scenario') && <QuizForm slide={slide} idx={slideIdx} />}
          {(slide.type === 'bullets' || slide.type === 'recap') && <BulletsForm slide={slide} idx={slideIdx} type={slide.type} />}
          {slide.type === 'exam' && <ExamForm slide={slide} idx={slideIdx} />}
        </div>
      </div>
    </div>
  )
}
