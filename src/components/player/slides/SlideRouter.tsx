'use client'
import { Slide } from '@/lib/types'
import HeroSlide from './HeroSlide'
import AccordionSlide from './AccordionSlide'
import FlipcardSlide from './FlipcardSlide'
import QuizSlide from './QuizSlide'
import BulletsSlide from './BulletsSlide'
import ExamSlide from './ExamSlide'

interface Props { slide: Slide; idx: number }

export default function SlideRouter({ slide, idx }: Props) {
  switch (slide.type) {
    case 'hero': return <HeroSlide slide={slide} idx={idx} />
    case 'accordion': return <AccordionSlide slide={slide} idx={idx} />
    case 'flipcard': return <FlipcardSlide slide={slide} idx={idx} />
    case 'quiz':
    case 'scenario': return <QuizSlide slide={slide} idx={idx} />
    case 'bullets': return <BulletsSlide slide={slide} idx={idx} type="bullets" />
    case 'recap': return <BulletsSlide slide={slide} idx={idx} type="recap" />
    case 'exam': return <ExamSlide slide={slide} idx={idx} />
    default: return (
      <div className="flex items-center justify-center h-full bg-slate-50 text-slate-500">
        Type de slide inconnu : {slide.type}
      </div>
    )
  }
}
