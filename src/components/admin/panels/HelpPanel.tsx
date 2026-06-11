'use client'
import { useState } from 'react'
import { ChevronDown, BookOpen, Layers, LayoutGrid, Upload, User, Code2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { PLATFORM } from '@/lib/config'
import { LucideIcon } from 'lucide-react'

const STEPS: { num: string; icon: LucideIcon; color: string; title: string; content: string }[] = [
  {
    num: '01', icon: BookOpen, color: 'bg-primary-light text-primary border-primary-border/40',
    title: 'Créer une formation',
    content: 'Cliquez "Nouveau cours" dans la barre du haut ou la sidebar. Donnez un titre, configurez le personnage guide (nom + emoji), définissez le seuil de réussite (70% par défaut) et choisissez la couleur thème.',
  },
  {
    num: '02', icon: Layers, color: 'bg-violet-50 text-violet-700 border-violet-100',
    title: 'Construire vos slides',
    content: 'Dans l\'éditeur, cliquez "+ Ajouter" pour choisir un type de slide. Commencez toujours par un Hero (slide d\'accueil). Réorganisez les slides par glisser-déposer. Chaque modification est sauvegardée automatiquement.',
  },
  {
    num: '03', icon: LayoutGrid, color: 'bg-blue-50 text-blue-700 border-blue-100',
    title: '8 types de slides disponibles',
    content: '• Hero — Accueil de la formation avec titre, badges et guide\n• Accordion — Sections dépliables à explorer\n• Flipcard — Cartes à retourner recto/verso\n• Quiz — QCM noté avec feedback immédiat\n• Scénario — Mise en situation interactive\n• Points clés — Liste animée de points importants\n• Récap — Résumé avant l\'examen\n• Examen final — Évaluation multi-questions avec timer optionnel',
  },
  {
    num: '04', icon: Upload, color: 'bg-success-light text-success border-success-border/40',
    title: 'Publier et partager',
    content: 'Allez dans "Publier" (sidebar), sélectionnez votre formation — elle est pré-sélectionnée si vous venez de l\'éditer. Copiez le lien direct (recommandé) ou le code brut. Envoyez par email, WhatsApp ou tout autre canal.',
  },
  {
    num: '05', icon: User, color: 'bg-amber-50 text-amber-700 border-amber-100',
    title: 'Côté apprenant',
    content: 'L\'apprenant accède à /learn, colle le code, démarre. Sa progression est sauvegardée automatiquement dans son navigateur. S\'il ferme et revient, il peut reprendre là où il s\'est arrêté. En fin de formation, une attestation est générée.',
  },
]

const SLIDE_SCORES = [
  { type: 'Quiz / Scénario', pts: '+20 pts', color: 'text-primary bg-primary-light' },
  { type: 'Examen final',    pts: '+15 pts / question', color: 'text-violet-700 bg-violet-50' },
  { type: 'Accordion',       pts: '+10 pts', color: 'text-blue-700 bg-blue-50' },
  { type: 'Flipcard',        pts: '+10 pts', color: 'text-blue-700 bg-blue-50' },
  { type: 'Points clés',     pts: '+5 pts', color: 'text-success bg-success-light' },
  { type: 'Récap',           pts: '+5 pts', color: 'text-success bg-success-light' },
]

export default function HelpPanel() {
  const [open, setOpen] = useState<number[]>([0])
  const toggle = (i: number) => setOpen(open.includes(i) ? open.filter(x => x !== i) : [...open, i])

  return (
    <div className="max-w-3xl mx-auto px-6 py-8 lg:px-8 space-y-8">

      <div>
        <h1 className="text-[24px] font-semibold text-text-1 tracking-tight">Guide d'utilisation</h1>
        <p className="text-[13px] text-text-3 mt-1">Tout ce que vous devez savoir pour créer et partager une formation.</p>
      </div>

      {/* Workflow rapide */}
      <div className="bg-surface rounded-lg border border-border p-5">
        <p className="text-[10px] font-bold text-text-3 uppercase tracking-[0.12em] mb-4">Flux en 5 étapes</p>
        <div className="flex flex-wrap items-center gap-2">
          {['Créer', 'Ajouter slides', 'Aperçu', 'Publier', 'Partager'].map((s, i, arr) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <span className="text-[13px] font-medium text-text-1">{s}</span>
              </div>
              {i < arr.length - 1 && <span className="text-text-4 text-[12px]">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Accordion steps */}
      <div className="space-y-2">
        {STEPS.map((s, i) => {
          const Icon = s.icon
          const isOpen = open.includes(i)
          return (
            <div
              key={i}
              className={cn(
                'bg-surface rounded-lg border overflow-hidden transition-all',
                isOpen ? 'border-primary-border shadow-sm' : 'border-border'
              )}
            >
              <button
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-surface-2/50 transition-colors"
              >
                <div className={cn('w-9 h-9 rounded-md flex items-center justify-center shrink-0 border', s.color)}>
                  <Icon size={16} />
                </div>
                <span className="text-[10px] font-bold text-text-4 font-mono tracking-wider mr-1">{s.num}</span>
                <span className="flex-1 text-[14px] font-semibold text-text-1">{s.title}</span>
                <ChevronDown size={16} className={cn('shrink-0 transition-transform', isOpen ? 'rotate-180 text-primary' : 'text-text-4')} />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] as [number,number,number,number] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-border-subtle">
                      <p className="text-[13px] text-text-2 leading-relaxed whitespace-pre-line mt-3.5">{s.content}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      {/* Tableau de scoring */}
      <div className="bg-surface rounded-lg border border-border p-5">
        <p className="text-[10px] font-bold text-text-3 uppercase tracking-[0.12em] mb-4">Système de score</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SLIDE_SCORES.map((s, i) => (
            <div key={i} className="flex items-center justify-between bg-surface-2 rounded-md px-3 py-2.5 border border-border-subtle">
              <span className="text-[12px] text-text-2 font-medium">{s.type}</span>
              <span className={cn('text-[11px] font-bold px-1.5 py-0.5 rounded-md', s.color)}>{s.pts}</span>
            </div>
          ))}
        </div>
        <p className="text-[11.5px] text-text-3 mt-3 leading-snug">
          Le seuil de réussite (% du score max) est configurable par formation. Par défaut : 70%.
        </p>
      </div>

      {/* Note technique */}
      <div className="bg-slate-900 rounded-lg p-5 flex items-start gap-3">
        <div className="w-9 h-9 rounded-md bg-white/10 flex items-center justify-center shrink-0">
          <Code2 size={16} className="text-white/60" />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-white">Architecture 100% frontend</p>
          <p className="text-[12px] text-white/50 mt-1 leading-relaxed">
            {PLATFORM.name} fonctionne <strong className="text-white/70">sans serveur</strong>. Chaque formation est encodée en LZ-String (compression ~70%). Aucune donnée n'est transmise sur internet — tout reste local. Les formations se partagent via URL hash ou code texte.
          </p>
        </div>
      </div>

    </div>
  )
}