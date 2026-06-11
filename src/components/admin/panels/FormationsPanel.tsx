'use client'
import { useState } from 'react'
import { Plus, Trash2, Rocket, Layers, Clock, Search, CheckCircle2, Circle, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAdminStore } from '@/store/adminStore'
import { Formation } from '@/lib/types'
import { cn } from '@/lib/utils'
import { formatDistanceToNow } from '@/lib/dateUtils'
import FormationAvatar from '@/components/FormationAvatar'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
}
const row: import('framer-motion').Variants = {
  hidden: { opacity: 0, y: 6 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
}

type Filter = 'all' | 'published' | 'draft'

export default function FormationsPanel() {
  const { formations, openCreateModal, openEditor, openPublish, removeFormation } = useAdminStore()
  const [confirm, setConfirm] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  function handleDelete(id: string) {
    if (confirm === id) { removeFormation(id); setConfirm(null) }
    else { setConfirm(id); setTimeout(() => setConfirm(null), 3000) }
  }

  const filtered = formations.filter(f => {
    const matchSearch = !search || (f.titre || '').toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || (filter === 'published' ? f.publie : !f.publie)
    return matchSearch && matchFilter
  })

  const counts = {
    all: formations.length,
    published: formations.filter(f => f.publie).length,
    draft: formations.filter(f => !f.publie).length,
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 lg:px-8">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[24px] font-semibold text-text-1 tracking-tight">Mes formations</h1>
          <p className="text-[13px] text-text-2 mt-0.5">
            {formations.length} cours · {counts.published} publiés
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 h-9 px-4 rounded-md text-[13px] font-medium bg-primary text-primary-foreground hover:bg-primary-hover transition-colors self-start"
        >
          <Plus size={14} strokeWidth={2.5} /> Nouveau cours
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex items-center gap-2 h-9 px-3 rounded-md border border-border bg-surface flex-1 max-w-xs focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 transition-all">
          <Search size={14} className="text-text-3 shrink-0" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher…"
            className="flex-1 bg-transparent text-[13px] text-text-1 placeholder:text-text-3 outline-none"
          />
        </div>

        <div className="flex items-center gap-1 bg-surface-2 rounded-md p-1 self-start">
          {(['all', 'published', 'draft'] as Filter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'flex items-center gap-1.5 h-8 px-3 rounded text-[12px] font-medium transition-all',
                filter === f
                  ? 'bg-surface text-text-1 border border-border shadow-xs'
                  : 'text-text-2 hover:text-text-1'
              )}
            >
              {f === 'all' ? 'Tous' : f === 'published' ? 'Publiés' : 'Brouillons'}
              <span className={cn(
                'text-[10px] font-bold px-1 rounded',
                filter === f ? 'text-primary' : 'text-text-3'
              )}>
                {counts[f]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Empty hasFormations={formations.length > 0} onCreate={openCreateModal} />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface rounded-lg border border-border overflow-hidden"
        >
          <div className="hidden sm:grid grid-cols-[auto_1fr_80px_80px_110px_auto] items-center gap-4 px-5 py-2.5 border-b border-border-subtle bg-surface-2">
            <div className="w-9" />
            <span className="text-[10px] font-medium text-text-3 uppercase tracking-wider">Titre</span>
            <span className="text-[10px] font-medium text-text-3 uppercase tracking-wider text-center">Slides</span>
            <span className="text-[10px] font-medium text-text-3 uppercase tracking-wider text-center">Statut</span>
            <span className="text-[10px] font-medium text-text-3 uppercase tracking-wider">Modifié</span>
            <div className="w-16" />
          </div>

          <motion.div variants={stagger} initial="hidden" animate="show">
            {filtered.map((f, i) => (
              <motion.div key={f.id} variants={row}>
                <FormationRow
                  formation={f}
                  last={i === filtered.length - 1}
                  confirmDelete={confirm === f.id}
                  onEdit={() => openEditor(f.id)}
                  onPublish={() => openPublish(f.id)}
                  onDelete={() => handleDelete(f.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

function FormationRow({ formation: f, last, confirmDelete, onEdit, onPublish, onDelete }: {
  formation: Formation; last: boolean; confirmDelete: boolean
  onEdit(): void; onPublish(): void; onDelete(): void
}) {
  return (
    <div className={cn(
      'grid grid-cols-1 sm:grid-cols-[auto_1fr_80px_80px_110px_auto] items-center gap-4 px-5 py-3.5',
      'hover:bg-surface-2 transition-colors group cursor-pointer',
      !last && 'border-b border-border-subtle'
    )}
    onClick={onEdit}
    >
      <FormationAvatar titre={f.titre} couleur={f.couleur} size="md" className="shrink-0" />

      <div className="min-w-0">
        <div className="text-[13.5px] font-semibold text-text-1 truncate">
          {f.titre || <span className="italic text-text-3">Sans titre</span>}
        </div>
        {f.sousTitre && <div className="text-[11.5px] text-text-2 truncate mt-0.5">{f.sousTitre}</div>}
      </div>

      <div className="hidden sm:flex items-center justify-center gap-1.5">
        <Layers size={12} className="text-text-4" />
        <span className="text-[12px] font-medium text-text-2">{f.slides?.length || 0}</span>
      </div>

      <div className="hidden sm:flex items-center justify-center">
        {f.publie
          ? <span className="flex items-center gap-1 text-[11px] font-semibold text-success bg-success-light border border-success-border/40 px-2 py-0.5 rounded-md">
              <CheckCircle2 size={10} /> Publiée
            </span>
          : <span className="flex items-center gap-1 text-[11px] font-medium text-text-3 bg-surface-2 px-2 py-0.5 rounded-md">
              <Circle size={10} /> Brouillon
            </span>
        }
      </div>

      <div className="hidden sm:flex items-center gap-1.5 text-[11.5px] text-text-3">
        <Clock size={11} className="shrink-0" />
        {formatDistanceToNow(f.updatedAt || f.createdAt)}
      </div>

      <div
        className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onPublish}
          title={f.publie ? 'Republier' : 'Publier'}
          className="w-8 h-8 flex items-center justify-center rounded-md text-primary bg-primary-light border border-primary-border/40 hover:bg-primary/10 transition-colors"
        >
          <Rocket size={12} />
        </button>
        <button
          onClick={onDelete}
          title={confirmDelete ? 'Confirmer la suppression' : 'Supprimer'}
          className={cn(
            'w-8 h-8 flex items-center justify-center rounded-md transition-colors',
            confirmDelete
              ? 'text-danger bg-danger-light border border-danger-border/40'
              : 'text-text-3 hover:text-danger hover:bg-danger-light border border-transparent hover:border-danger-border/40'
          )}
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  )
}

function Empty({ hasFormations, onCreate }: { hasFormations: boolean; onCreate(): void }) {
  return (
    <div className="bg-surface rounded-lg border border-border flex flex-col items-center justify-center py-20 gap-4 text-center px-8">
      <div className="w-14 h-14 rounded-lg bg-surface-2 flex items-center justify-center">
        <Search size={22} className="text-text-3" />
      </div>
      <div>
        <p className="text-[15px] font-semibold text-text-1">
          {hasFormations ? 'Aucun résultat' : 'Aucune formation'}
        </p>
        <p className="text-[12px] text-text-2 mt-1">
          {hasFormations ? 'Essayez un autre terme ou filtre.' : 'Créez votre premier cours pour commencer.'}
        </p>
      </div>
      {!hasFormations && (
        <button
          onClick={onCreate}
          className="flex items-center gap-2 h-9 px-4 rounded-md text-[12px] font-medium bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
        >
          <Plus size={13} /> Créer un cours
        </button>
      )}
    </div>
  )
}