'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

const VARIANTS = {
  default: { icon: null,        bg: 'bg-white',           border: 'border-slate-200',  text: 'text-slate-800',  iconColor: '' },
  success: { icon: CheckCircle2, bg: 'bg-emerald-50',     border: 'border-emerald-200', text: 'text-emerald-800', iconColor: 'text-emerald-500' },
  error:   { icon: AlertCircle,  bg: 'bg-red-50',         border: 'border-red-200',     text: 'text-red-800',     iconColor: 'text-red-500' },
  warning: { icon: AlertTriangle, bg: 'bg-amber-50',      border: 'border-amber-200',   text: 'text-amber-800',   iconColor: 'text-amber-500' },
  info:    { icon: Info,         bg: 'bg-blue-50',        border: 'border-blue-200',    text: 'text-blue-800',    iconColor: 'text-blue-500' },
} as const

export default function Toaster() {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none max-w-sm w-full">
      <AnimatePresence mode="popLayout">
        {toasts.map(t => {
          const v = VARIANTS[t.variant || 'default']
          const Icon = v.icon
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={cn(
                'pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm',
                v.bg, v.border
              )}
            >
              {Icon && <Icon size={16} className={cn('shrink-0 mt-0.5', v.iconColor)} />}
              <div className="flex-1 min-w-0">
                <p className={cn('text-[13px] font-semibold leading-snug', v.text)}>{t.title}</p>
                {t.description && (
                  <p className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">{t.description}</p>
                )}
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
