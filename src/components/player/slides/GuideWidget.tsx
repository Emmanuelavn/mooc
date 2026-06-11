'use client'
import { cn } from '@/lib/utils'
interface Props { emoji: string; nom: string; role?: string; message: string; visible?: boolean }

export default function GuideWidget({ emoji, nom, role, message, visible = true }: Props) {
  const initial = nom ? nom[0].toUpperCase() : 'G'; const display = emoji?.trim() ? emoji : initial
  return (
    <div className={cn('flex items-end gap-2 transition-all duration-300', visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2')}>
      <div className="w-8 h-8 rounded bg-[#DBEAFE] flex items-center justify-center shrink-0 text-[13px]">{display}</div>
      <div className="flex-1 min-w-0 overflow-hidden">
        <div className="text-[9px] font-medium text-[#94A3B8] uppercase tracking-wider mb-0.5 truncate">{nom}{role ? <span className="font-normal"> · {role}</span> : ''}</div>
        <div className="bg-[#F1F5F9] border border-[#E2E8F0] rounded rounded-bl-none px-3 py-2 text-[12px] text-[#475569] leading-relaxed break-words" role="status" aria-live="polite" dangerouslySetInnerHTML={{ __html: message }} />
      </div>
    </div>
  )
}
