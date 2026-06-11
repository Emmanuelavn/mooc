'use client'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowRight, Palette } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'
import { ACCENT_COLORS, AccentColor } from '@/lib/types'
import { cn } from '@/lib/utils'

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function CreateFormationModal() {
  const { showCreateModal, closeCreateModal, createFormation, openEditor, saveFormation } = useAdminStore()
  const [titre, setTitre] = useState('')
  const [couleur, setCouleur] = useState<AccentColor>('green')
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (showCreateModal) {
      setTitre(''); setCouleur('green'); setError('')
      setTimeout(() => inputRef.current?.focus(), 120)
    }
  }, [showCreateModal])

  function handleCreate() {
    const t = titre.trim()
    if (!t) { setError('Donnez un titre à votre formation.'); inputRef.current?.focus(); return }
    const id = createFormation()
    saveFormation({ titre: t, couleur })
    closeCreateModal()
    openEditor(id)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleCreate()
    if (e.key === 'Escape') closeCreateModal()
  }

  return (
    <AnimatePresence>
      {showCreateModal && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 bg-black/40 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCreateModal}
          />

          <motion.div
            key="modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.3, ease }}
          >
            <div
              className="w-full max-w-md bg-surface rounded-lg border border-border shadow-lg pointer-events-auto overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 pt-6 pb-0">
                <div>
                  <h2 className="text-[18px] font-semibold text-text-1 tracking-tight">Nouvelle formation</h2>
                  <p className="text-[13px] text-text-3 mt-0.5">Donnez-lui un titre pour commencer.</p>
                </div>
                <button
                  onClick={closeCreateModal}
                  aria-label="Fermer"
                  className="w-8 h-8 flex items-center justify-center rounded-md text-text-3 hover:text-text-1 hover:bg-surface-2 transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="px-6 py-6 space-y-5">

                <div className="space-y-2">
                  <label className="block text-[11px] font-semibold text-text-2 uppercase tracking-wider">
                    Titre de la formation *
                  </label>
                  <input
                    ref={inputRef}
                    value={titre}
                    onChange={e => { setTitre(e.target.value); setError('') }}
                    onKeyDown={handleKey}
                    placeholder="Ex : Protection des données RGPD"
                    className={cn(
                      'w-full h-10 px-3.5 rounded-md border text-[14px] text-text-1 placeholder:text-text-4 outline-none transition-all',
                      error
                        ? 'border-danger ring-1 ring-danger/20'
                        : 'border-border focus:border-primary focus:ring-1 focus:ring-primary/20'
                    )}
                  />
                  {error && <p className="text-[12px] text-danger">{error}</p>}
                </div>

                <div className="space-y-2.5">
                  <label className="flex items-center gap-1.5 text-[11px] font-semibold text-text-2 uppercase tracking-wider">
                    <Palette size={11} /> Couleur du thème
                  </label>
                  <div className="flex gap-2.5">
                    {ACCENT_COLORS.map(c => (
                      <button
                        key={c.id}
                        type="button"
                        title={c.label}
                        onClick={() => setCouleur(c.id)}
                        className={cn(
                          'flex flex-col items-center gap-1.5 transition-all',
                          couleur === c.id ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                        )}
                      >
                        <div
                          className={cn(
                            'w-9 h-9 rounded-md border-2 transition-all flex items-center justify-center text-white text-[13px] font-bold',
                            couleur === c.id ? 'border-text-1 scale-105' : 'border-transparent'
                          )}
                          style={{ background: c.hex }}
                        >
                          {couleur === c.id && '✓'}
                        </div>
                        <span className="text-[10px] text-text-3 font-medium">{c.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              <div className="flex items-center justify-between px-6 pb-6 pt-0 gap-3">
                <button
                  onClick={closeCreateModal}
                  className="h-9 px-4 rounded-md text-[13px] font-medium text-text-2 hover:text-text-1 hover:bg-surface-2 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleCreate}
                  className="flex items-center gap-2 h-9 px-4 rounded-md text-[13px] font-medium bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  Créer et commencer <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}