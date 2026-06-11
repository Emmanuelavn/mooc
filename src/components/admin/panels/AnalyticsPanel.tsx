'use client'
import { BarChart3, Clock, Trophy, Users, TrendingUp, BookOpen, CheckCircle2 } from 'lucide-react'
import { getAllFormationAnalytics, formatDuration } from '@/hooks/use-analytics'
import { cn } from '@/lib/utils'

export default function AnalyticsPanel() {
  const analytics = getAllFormationAnalytics()
  
  const totalStarted = analytics.length
  const totalCompleted = analytics.filter(a => a.completedAt).length
  const totalTime = analytics.reduce((sum, a) => sum + a.totalTimeSpent, 0)
  const avgScore = analytics.length > 0 
    ? Math.round(analytics.reduce((sum, a) => sum + (a.bestScore / Math.max(a.maxScore, 1)) * 100, 0) / analytics.length)
    : 0

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 lg:px-8 space-y-8">
      
      <div>
        <h1 className="text-[24px] font-semibold text-text-1 tracking-tight">Analytics</h1>
        <p className="text-[13px] text-text-2 mt-0.5">
          Statistiques d'apprentissage de cet appareil
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Users size={16} />}
          iconBg="bg-blue-50 text-blue-600"
          label="Formations commencées"
          value={totalStarted}
        />
        <StatCard
          icon={<CheckCircle2 size={16} />}
          iconBg="bg-success-light text-success"
          label="Formations terminées"
          value={totalCompleted}
        />
        <StatCard
          icon={<Clock size={16} />}
          iconBg="bg-violet-50 text-violet-600"
          label="Temps total"
          value={formatDuration(totalTime)}
        />
        <StatCard
          icon={<TrendingUp size={16} />}
          iconBg="bg-amber-50 text-amber-600"
          label="Score moyen"
          value={`${avgScore}%`}
        />
      </div>

      <div>
        <h2 className="text-[15px] font-semibold text-text-1 mb-4">Historique des formations</h2>
        
        {analytics.length === 0 ? (
          <div className="bg-surface rounded-lg border border-border p-8 text-center">
            <BarChart3 size={32} className="text-text-4 mx-auto mb-3" />
            <p className="text-[13px] text-text-2">Aucune donnée d'apprentissage pour le moment.</p>
            <p className="text-[12px] text-text-3 mt-1">Les statistiques apparaîtront après avoir suivi une formation.</p>
          </div>
        ) : (
          <div className="bg-surface rounded-lg border border-border overflow-hidden">
            {analytics.map((a, i) => (
              <FormationRow
                key={a.formationId}
                analytics={a}
                last={i === analytics.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, iconBg, label, value }: {
  icon: React.ReactNode; iconBg: string; label: string
  value: number | string
}) {
  return (
    <div className="bg-surface rounded-lg border border-border p-5 flex flex-col gap-3">
      <div className={cn('w-9 h-9 rounded-md flex items-center justify-center', iconBg)}>{icon}</div>
      <div>
        <div className="text-[24px] font-bold tracking-tight leading-none text-text-1">{value}</div>
        <div className="text-[11px] text-text-3 font-medium mt-1.5">{label}</div>
      </div>
    </div>
  )
}

function FormationRow({ analytics: a, last }: {
  analytics: ReturnType<typeof getAllFormationAnalytics>[0]; last: boolean
}) {
  const pct = a.maxScore > 0 ? Math.round((a.bestScore / a.maxScore) * 100) : 0
  const completed = !!a.completedAt
  
  return (
    <div className={cn(
      'flex items-center gap-4 px-5 py-4 hover:bg-surface-2 transition-colors',
      !last && 'border-b border-border-subtle'
    )}>
      <div className={cn(
        'w-10 h-10 rounded-md flex items-center justify-center shrink-0',
        completed ? 'bg-success-light' : 'bg-surface-2'
      )}>
        {completed
          ? <CheckCircle2 size={18} className="text-success" />
          : <BookOpen size={18} className="text-text-4" />
        }
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-text-1 truncate">
            {a.formationTitle || 'Formation sans titre'}
          </span>
          {completed && (
            <span className="text-[10px] font-semibold text-success bg-success-light border border-success-border/40 px-1.5 py-0.5 rounded-full">
              Terminée
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[11px] text-text-3 flex items-center gap-1">
            <Clock size={10} /> {formatDuration(a.totalTimeSpent)}
          </span>
          <span className="text-[11px] text-text-3">
            {a.totalSessions} session{a.totalSessions > 1 ? 's' : ''}
          </span>
          <span className="text-[11px] text-text-3">
            {a.lastSlideIndex + 1}/{a.totalSlides} slides
          </span>
        </div>
      </div>
      
      <div className="shrink-0 text-right">
        <div className={cn(
          'text-[16px] font-bold',
          pct >= 70 ? 'text-success' : pct >= 50 ? 'text-amber-500' : 'text-text-3'
        )}>
          {pct}%
        </div>
        <div className="text-[10px] text-text-3">
          {a.bestScore}/{a.maxScore} pts
        </div>
      </div>
    </div>
  )
}