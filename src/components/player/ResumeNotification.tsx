'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play, Clock } from 'lucide-react'
import { loadProgress } from '@/lib/db'
import { getFormation } from '@/lib/db'
import { cn } from '@/lib/utils'

interface ResumeNotificationProps {
  onLaunch: (formationId: string) => void
}

export default function ResumeNotification({ onLaunch }: ResumeNotificationProps) {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [formationInfo, setFormationInfo] = useState<{
    id: string
    titre: string
    cur: number
    total: number
    lastActivity: number
  } | null>(null)

  useEffect(() => {
    const keys = Object.keys(localStorage)
    const progressKeys = keys.filter(k => k.startsWith('lms-prog-'))
    
    for (const key of progressKeys) {
      try {
        const data = JSON.parse(localStorage.getItem(key) || '{}')
        if (data.cur > 0 && data.code) {
          const formationId = key.replace('lms-prog-', '')
          const formation = getFormation(formationId)
          if (formation && formation.slides.length > 0) {
            setFormationInfo({
              id: formationId,
              titre: formation.titre || 'Formation sans titre',
              cur: data.cur,
              total: formation.slides.length,
              lastActivity: Date.now(),
            })
            setVisible(true)
            break
          }
        }
      } catch {}
    }
  }, [])

  if (dismissed || !formationInfo) return null

  const progress = Math.round((formationInfo.cur / Math.max(formationInfo.total - 1, 1)) * 100)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="bg-primary/10 border border-primary/20 rounded-lg p-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center shrink-0">
              <Play size={16} className="text-white" fill="currentColor" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-white">Reprendre votre formation ?</p>
              <p className="text-[12px] text-white/60 mt-0.5 truncate">
                {formationInfo.titre}
              </p>
              
              {/* Progress bar */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>
                <span className="text-[10px] text-white/40 font-medium">
                  {progress}%
                </span>
              </div>
              
              <div className="flex items-center gap-1 mt-1.5">
                <Clock size={10} className="text-white/30" />
                <span className="text-[10px] text-white/30">
                  Slide {formationInfo.cur + 1} / {formationInfo.total}
                </span>
              </div>
            </div>
            
            <button
              onClick={() => { setDismissed(true); setVisible(false) }}
              className="shrink-0 w-6 h-6 flex items-center justify-center rounded-md text-white/30 hover:text-white/60 hover:bg-white/10 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
          
          <button
            onClick={() => onLaunch(formationInfo.id)}
            className="w-full mt-3 h-9 rounded-md text-[12px] font-semibold bg-primary text-primary-foreground hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
          >
            <Play size={12} fill="currentColor" /> Reprendre
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}