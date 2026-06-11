'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, Eye, Save, AlertCircle, Check, Trophy,
  Info, Settings2, Plus, GripVertical, X, Layers,
  Monitor, ChevronDown, ChevronRight,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAdminStore } from '@/store/adminStore'
import { ACCENT_COLORS, SLIDE_TYPES, SlideType } from '@/lib/types'
import { setPreview } from '@/lib/db'
import { encodeFormation } from '@/lib/lzstring'
import { calcMaxScore, cn } from '@/lib/utils'
import { FormField, FormInput, FormHint, FormTextarea } from '../FormPrimitives'
import SlideForm from '../editor/SlideForm'
import SlideTypeIcon from '@/components/SlideTypeIcon'
import { DndContext, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { formatDistanceToNow } from '@/lib/dateUtils'

const PICKER_GROUPS = [
  {
    label: 'Contenu pédagogique',
    desc: 'Présenter vos informations',
    color: 'bg-blue-50 text-blue-700 border-blue-100',
    types: ['hero', 'bullets', 'recap'] as SlideType[],
  },
  {
    label: 'Interactif',
    desc: "L'apprenant doit agir pour avancer",
    color: 'bg-violet-50 text-violet-700 border-violet-100',
    types: ['accordion', 'flipcard', 'scenario'] as SlideType[],
  },
  {
    label: 'Évaluation',
    desc: 'Tester les connaissances',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    types: ['quiz', 'exam'] as SlideType[],
  },
]

const SCORE_MAP: Partial<Record<SlideType, string>> = {
  accordion: '+10 pts', flipcard: '+10 pts',
  quiz: '+20 pts', scenario: '+20 pts',
  bullets: '+5 pts', recap: '+5 pts',
  exam: '+15 pts/q',
}

type EditorMode = 'welcome' | 'settings' | 'picker' | 'slide'

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function EditorPanel() {
  const {
    formations, editingId, editingSlideIdx, dirty,
    closeEditor, saveFormation, setDirty, addSlide,
    deleteSlide, reorderSlides, setEditingSlide,
  } = useAdminStore()

  const formation = formations.find(f => f.id === editingId)
  const [toast, setToast] = useState('')
  const [mode, setMode] = useState<EditorMode>(() =>
    !formation?.slides?.length ? 'welcome' : editingSlideIdx >= 0 ? 'slide' : 'settings'
  )

  const [titre, setTitre] = useState(formation?.titre || '')
  const [sousTitre, setSousTitre] = useState(formation?.sousTitre || '')
  const [guideEmoji, setGuideEmoji] = useState(formation?.guide?.emoji || '👨‍💼')
  const [guideNom, setGuideNom] = useState(formation?.guide?.nom || '')
  const [guideRole, setGuideRole] = useState(formation?.guide?.role || '')
  const [seuil, setSeuil] = useState(formation?.seuil ?? 70)
  const [badges, setBadges] = useState((formation?.badges || []).join(', '))
  const [couleur, setCouleur] = useState(formation?.couleur || 'green')

  useEffect(() => {
    if (!formation) return
    setTitre(formation.titre || '')
    setSousTitre(formation.sousTitre || '')
    setGuideEmoji(formation.guide?.emoji || '👨‍💼')
    setGuideNom(formation.guide?.nom || '')
    setGuideRole(formation.guide?.role || '')
    setSeuil(formation.seuil ?? 70)
    setBadges((formation.badges || []).join(', '))
    setCouleur(formation.couleur || 'green')
  }, [editingId])

  useEffect(() => {
    if (editingSlideIdx >= 0) setMode('slide')
  }, [editingSlideIdx])

  useEffect(() => {
    if (formation && formation.slides.length === 0) setMode('welcome')
  }, [formation?.slides?.length])

  if (!formation) return null

  const maxScore = calcMaxScore(formation.slides || [])
  const nbSlides = formation.slides?.length || 0

  function showToast(msg: string) { setToast(msg); setTimeout(() => setToast(''), 2800) }

  function handleSave() {
    saveFormation({
      titre: titre.trim() || 'Formation sans titre',
      sousTitre,
      guide: { emoji: guideEmoji, nom: guideNom || 'Guide', role: guideRole },
      seuil: seuil || 70,
      badges: badges.split(',').map(b => b.trim()).filter(Boolean),
      couleur: couleur as any,
    })
    showToast('Paramètres sauvegardés')
  }

  function handlePreview() {
    if (!formation) return
    const payload = {
      formation: { id: formation.id, titre: formation.titre, sousTitre: formation.sousTitre, guide: formation.guide, badges: formation.badges, couleur: formation.couleur, seuil: formation.seuil },
      slides: formation.slides,
    }
    setPreview(encodeFormation(payload))
    window.open('/learn', '_blank')
  }

  function handleBack() {
    if (dirty && !window.confirm('Des modifications non sauvegardées seront perdues. Quitter quand même ?')) return
    closeEditor()
  }

  function handlePickType(type: SlideType) {
    addSlide(type)
  }

  function handleSelectSlide(idx: number) {
    setEditingSlide(idx)
    setMode('slide')
  }

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))
  function handleDragEnd(event: DragEndEvent) {
    if (!formation) return
    const { active, over } = event
    if (!over || active.id === over.id) return
    const from = formation.slides.findIndex(s => s.id === active.id)
    const to   = formation.slides.findIndex(s => s.id === over.id)
    if (from !== -1 && to !== -1) reorderSlides(from, to)
  }

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">

      {/* ─── Topbar ─── */}
      <header className="h-14 flex items-center justify-between px-5 border-b border-border bg-white shrink-0 z-10">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 text-[12px] font-medium text-text-3 hover:text-text-1 transition-colors shrink-0"
          >
            <ArrowLeft size={14} /> Retour
          </button>
          <div className="w-px h-4 bg-border shrink-0" />
          <span className="text-[14px] font-semibold text-text-1 truncate max-w-[200px]">
            {formation.titre || <span className="italic text-text-3 font-normal">Nouvelle formation</span>}
          </span>
          {dirty && (
            <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full shrink-0">
              <AlertCircle size={9} /> Non sauvegardé
            </span>
          )}
          {nbSlides > 0 && (
            <span className="hidden sm:block text-[11px] text-text-3 shrink-0">{nbSlides} slide{nbSlides > 1 ? 's' : ''}</span>
          )}
          {maxScore > 0 && (
            <span className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary-light border border-primary-border/40 px-2 py-0.5 rounded-full shrink-0">
              <Trophy size={10} /> {maxScore} pts
            </span>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={handlePreview} className="flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium border border-border text-text-2 hover:bg-surface-2 transition-colors">
            <Eye size={13} /> Aperçu
          </button>
          <button onClick={handleSave} className="flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-semibold bg-primary text-primary-foreground hover:bg-primary-hover transition-colors">
            <Save size={13} /> Sauvegarder
          </button>
        </div>
      </header>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25, ease }}
            className="absolute top-[72px] right-5 z-50 bg-white border border-success-border text-success text-[12px] font-semibold px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-2"
          >
            <Check size={13} className="text-success" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Corps : Rail gauche + Panneau principal ─── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ════ RAIL GAUCHE ════ */}
        <aside className="w-[220px] shrink-0 border-r border-border flex flex-col bg-white overflow-hidden">

          <button
            onClick={() => setMode('settings')}
            className={cn(
              'flex items-center gap-2.5 px-4 py-3.5 border-b border-border text-left transition-all group',
              mode === 'settings' ? 'bg-primary-light' : 'hover:bg-surface-2'
            )}
          >
            <div className={cn(
              'w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-colors',
              mode === 'settings' ? 'bg-primary/20' : 'bg-surface-2 group-hover:bg-surface-2'
            )}>
              <Settings2 size={13} className={mode === 'settings' ? 'text-primary' : 'text-text-3'} />
            </div>
            <div className="min-w-0 flex-1">
              <div className={cn('text-[12px] font-semibold truncate', mode === 'settings' ? 'text-primary' : 'text-text-1')}>
                Paramètres
              </div>
              <div className="text-[10px] text-text-3 truncate">
                {formation.titre || 'Titre, guide, couleur…'}
              </div>
            </div>
            {mode === 'settings' && <ChevronRight size={12} className="text-primary shrink-0" />}
          </button>

          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0">
            <span className="text-[10px] font-bold text-text-3 uppercase tracking-wider">
              Slides <span className="text-text-4 font-normal normal-case">({nbSlides})</span>
            </span>
          </div>

          <div className="flex-1 overflow-y-auto py-1">
            {nbSlides === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 px-4 text-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-surface-2 flex items-center justify-center">
                  <Layers size={14} className="text-text-4" />
                </div>
                <p className="text-[11px] text-text-3 leading-snug">
                  Aucun slide — commencez par un Hero
                </p>
              </div>
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={formation.slides.map(s => s.id)} strategy={verticalListSortingStrategy}>
                  {formation.slides.map((sl, i) => {
                    const ti = SLIDE_TYPES.find(t => t.id === sl.type)
                    return (
                      <SortableItem
                        key={sl.id}
                        id={sl.id}
                        num={i + 1}
                        icon={ti?.icon || 'Monitor'}
                        typeName={ti?.name || sl.type}
                        title={sl.titre || 'Sans titre'}
                        selected={editingSlideIdx === i && mode === 'slide'}
                        onSelect={() => handleSelectSlide(i)}
                        onDelete={() => { deleteSlide(i); if (editingSlideIdx === i) setMode(formation.slides.length > 1 ? 'settings' : 'welcome') }}
                      />
                    )
                  })}
                </SortableContext>
              </DndContext>
            )}
          </div>

          <div className="p-3 border-t border-border shrink-0">
            <button
              onClick={() => setMode('picker')}
              className={cn(
                'w-full flex items-center justify-center gap-1.5 h-8 rounded-md text-[12px] font-semibold transition-all',
                mode === 'picker'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-primary-light text-primary border border-primary-border/40 hover:bg-primary/10'
              )}
            >
              <Plus size={13} /> Ajouter un slide
            </button>
          </div>
        </aside>

        {/* ════ PANNEAU PRINCIPAL ════ */}
        <main className="flex-1 overflow-hidden bg-surface-2">
          <AnimatePresence mode="wait">

            {mode === 'welcome' && (
              <motion.div
                key="welcome"
                className="h-full overflow-y-auto flex items-center justify-center p-8"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <WelcomePane onPick={handlePickType} />
              </motion.div>
            )}

            {mode === 'settings' && (
              <motion.div
                key="settings"
                className="h-full overflow-y-auto p-6 lg:p-8"
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease }}
              >
                <SettingsPane
                  titre={titre} setTitre={v => { setTitre(v); setDirty(true) }}
                  sousTitre={sousTitre} setSousTitre={v => { setSousTitre(v); setDirty(true) }}
                  guideEmoji={guideEmoji} setGuideEmoji={v => { setGuideEmoji(v); setDirty(true) }}
                  guideNom={guideNom} setGuideNom={v => { setGuideNom(v); setDirty(true) }}
                  guideRole={guideRole} setGuideRole={v => { setGuideRole(v); setDirty(true) }}
                  seuil={seuil} setSeuil={v => { setSeuil(v); setDirty(true) }}
                  badges={badges} setBadges={v => { setBadges(v); setDirty(true) }}
                  couleur={couleur} setCouleur={v => { setCouleur(v as import('@/lib/types').AccentColor); setDirty(true) }}
                  maxScore={maxScore}
                  onSave={handleSave}
                />
              </motion.div>
            )}

            {mode === 'picker' && (
              <motion.div
                key="picker"
                className="h-full overflow-y-auto p-6 lg:p-8"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease }}
              >
                <TypePickerPane onPick={handlePickType} onCancel={() => setMode(nbSlides > 0 ? 'slide' : 'welcome')} />
              </motion.div>
            )}

            {mode === 'slide' && editingSlideIdx >= 0 && editingSlideIdx < formation.slides.length && (
              <motion.div
                key={`slide-${editingSlideIdx}`}
                className="h-full overflow-hidden"
                initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease }}
              >
                <SlideForm formation={formation} slideIdx={editingSlideIdx} />
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

/* ════ PANES ════ */

function WelcomePane({ onPick }: { onPick: (t: SlideType) => void }) {
  const heroType = SLIDE_TYPES.find(t => t.id === 'hero')!
  return (
    <div className="w-full max-w-2xl space-y-8">
      <div className="bg-white rounded-lg border border-border p-8 text-center">
        <div className="w-14 h-14 rounded-lg bg-primary-light border border-primary-border/40 flex items-center justify-center mx-auto mb-5">
          <Monitor size={24} className="text-primary" />
        </div>
        <h2 className="text-[20px] font-bold text-text-1 tracking-tight">Ajoutez votre premier slide</h2>
        <p className="text-[13px] text-text-2 mt-2 leading-relaxed max-w-md mx-auto">
          Commencez par un <strong className="text-text-1">Hero</strong> — c'est la page d'accueil que vos apprenants verront en premier. Vous y mettrez le titre et la description de la formation.
        </p>
        <button
          onClick={() => onPick('hero')}
          className="mt-6 flex items-center gap-2 h-10 px-6 rounded-md text-[13px] font-semibold bg-primary text-primary-foreground hover:bg-primary-hover transition-colors mx-auto"
        >
          <Monitor size={14} /> Commencer avec un Hero
        </button>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[11px] text-text-3 font-medium shrink-0">ou choisissez un autre type</span>
          <div className="flex-1 h-px bg-border" />
        </div>
        <TypePickerPane onPick={onPick} compact />
      </div>
    </div>
  )
}

interface SettingsPaneProps {
  titre: string; setTitre(v: string): void
  sousTitre: string; setSousTitre(v: string): void
  guideEmoji: string; setGuideEmoji(v: string): void
  guideNom: string; setGuideNom(v: string): void
  guideRole: string; setGuideRole(v: string): void
  seuil: number; setSeuil(v: number): void
  badges: string; setBadges(v: string): void
  couleur: string; setCouleur(v: import('@/lib/types').AccentColor): void
  maxScore: number; onSave(): void
}

function SettingsPane({
  titre, setTitre, sousTitre, setSousTitre,
  guideEmoji, setGuideEmoji, guideNom, setGuideNom, guideRole, setGuideRole,
  seuil, setSeuil, badges, setBadges, couleur, setCouleur, maxScore, onSave,
}: SettingsPaneProps) {
  return (
    <div className="max-w-2xl space-y-8">

      <div>
        <h2 className="text-[18px] font-bold text-text-1 tracking-tight">Paramètres de la formation</h2>
        <p className="text-[13px] text-text-3 mt-1">Ces informations apparaissent sur la slide d'accueil et dans l'attestation finale.</p>
      </div>

      <SettingsSection title="Identité" icon="🎯">
        <div className="space-y-4">
          <FormField label="Titre de la formation *">
            <FormInput value={titre} onChange={(e: any) => setTitre(e.target.value)} placeholder="Ex : Protection des données RGPD" />
          </FormField>
          <FormField label="Sous-titre">
            <FormInput value={sousTitre} onChange={(e: any) => setSousTitre(e.target.value)} placeholder="Ex : Formation certifiante · 30 min" />
            <FormHint>Affiché sous le titre principal sur la slide d'accueil</FormHint>
          </FormField>
          <FormField label="Badges / Accréditations">
            <FormInput value={badges} onChange={(e: any) => setBadges(e.target.value)} placeholder="Ex : 📋 RGPD, ⚖️ Loi 78-17" />
            <FormHint>Séparés par des virgules — affichés comme étiquettes sur la slide d'accueil</FormHint>
          </FormField>
          <FormField label="Couleur thème">
            <div className="flex gap-3 pt-1 flex-wrap">
              {ACCENT_COLORS.map(c => (
                <button key={c.id} type="button" title={c.label}
                  onClick={() => setCouleur(c.id)}
                  className="flex flex-col items-center gap-1.5 transition-all"
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-md border-2 transition-all flex items-center justify-center text-white text-[11px] font-bold',
                      couleur === c.id ? 'border-text-1 scale-110' : 'border-transparent opacity-60 hover:opacity-90'
                    )}
                    style={{ background: c.hex }}
                  >
                    {couleur === c.id ? '✓' : ''}
                  </div>
                  <span className="text-[10px] text-text-3">{c.label}</span>
                </button>
              ))}
            </div>
          </FormField>
        </div>
      </SettingsSection>

      <SettingsSection title="Personnage guide" icon="👤">
        <p className="text-[12px] text-text-3 mb-4">Ce personnage accompagne l'apprenant slide par slide avec des bulles de texte.</p>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Avatar (emoji)">
              <FormInput value={guideEmoji} onChange={(e: any) => setGuideEmoji(e.target.value)} className="text-center text-xl" placeholder="👨‍💼" maxLength={4} />
            </FormField>
            <FormField label="Prénom / Nom">
              <FormInput value={guideNom} onChange={(e: any) => setGuideNom(e.target.value)} placeholder="Ex : Jean-Marc" />
            </FormField>
          </div>
          <FormField label="Titre / Rôle">
            <FormInput value={guideRole} onChange={(e: any) => setGuideRole(e.target.value)} placeholder="Ex : DPO · Expert RGPD" />
            <FormHint>Affiché sous le nom du guide sur chaque slide</FormHint>
          </FormField>
        </div>
      </SettingsSection>

      <SettingsSection title="Évaluation" icon="🏆">
        <div className="space-y-4">
          <FormField label="Seuil de réussite (%)">
            <div className="flex items-center gap-3">
              <FormInput type="number" value={seuil} onChange={(e: any) => setSeuil(parseInt(e.target.value) || 70)} min={0} max={100} className="w-24" />
              <span className="text-[12px] text-text-3">%</span>
            </div>
            <FormHint>L'apprenant doit atteindre ce pourcentage du score total pour valider la formation. Par défaut : 70 %</FormHint>
          </FormField>
          {maxScore > 0 && (
            <div className="flex items-start gap-2.5 bg-primary-light border border-primary-border/40 rounded-lg px-4 py-3">
              <Info size={14} className="text-primary mt-0.5 shrink-0" />
              <p className="text-[12px] text-primary leading-snug">
                Score max actuel : <b>{maxScore} pts</b> — l'apprenant doit obtenir au moins <b>{Math.round(maxScore * (seuil / 100))} pts</b> ({seuil}%)
              </p>
            </div>
          )}
        </div>
      </SettingsSection>

      <div className="pt-2">
        <button
          onClick={onSave}
          className="flex items-center gap-2 h-10 px-5 rounded-md text-[13px] font-semibold bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
        >
          <Save size={14} /> Sauvegarder les paramètres
        </button>
      </div>

    </div>
  )
}

function SettingsSection({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-border overflow-hidden">
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border-subtle">
        <span className="text-base">{icon}</span>
        <span className="text-[13px] font-semibold text-text-1">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function TypePickerPane({ onPick, onCancel, compact }: { onPick: (t: SlideType) => void; onCancel?: () => void; compact?: boolean }) {
  return (
    <div className={cn('space-y-6', compact ? 'max-w-2xl' : 'max-w-2xl')}>
      {!compact && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-bold text-text-1 tracking-tight">Quel type de slide ?</h2>
            <p className="text-[13px] text-text-3 mt-1">Choisissez le format qui correspond à votre contenu.</p>
          </div>
          {onCancel && (
            <button onClick={onCancel} className="flex items-center gap-1.5 text-[12px] text-text-3 hover:text-text-1 transition-colors">
              <X size={13} /> Annuler
            </button>
          )}
        </div>
      )}

      {PICKER_GROUPS.map(group => (
        <div key={group.label}>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn('text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border', group.color)}>
              {group.label}
            </span>
            <span className="text-[11px] text-text-3">{group.desc}</span>
          </div>
          <div className={cn('grid gap-2', compact ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3')}>
            {group.types.map(typeId => {
              const t = SLIDE_TYPES.find(x => x.id === typeId)!
              const pts = SCORE_MAP[typeId]
              return (
                <button
                  key={typeId}
                  onClick={() => onPick(typeId)}
                  className="flex items-center gap-2.5 p-3 bg-white rounded-lg border border-border hover:border-primary-border hover:bg-surface-2 active:scale-[0.98] transition-all text-left group"
                >
                  <div className="w-8 h-8 rounded-md bg-surface-2 group-hover:bg-primary-light flex items-center justify-center shrink-0 transition-colors">
                    <SlideTypeIcon icon={t.icon} size={15} className="text-text-3 group-hover:text-primary transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-semibold text-text-1 leading-tight">{t.name}</div>
                    {!compact && <div className="text-[10px] text-text-3 leading-tight mt-0.5 line-clamp-1">{t.desc}</div>}
                  </div>
                  {pts && (
                    <span className="text-[9px] font-bold text-primary bg-primary-light px-1.5 py-0.5 rounded shrink-0">
                      {pts}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ════ SORTABLE SLIDE ITEM ════ */
interface ItemProps { id: string; num: number; icon: string; typeName: string; title: string; selected: boolean; onSelect(): void; onDelete(): void }

function SortableItem({ id, num, icon, typeName, title, selected, onSelect, onDelete }: ItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'flex items-center gap-1 mx-2 mb-0.5 rounded-md border transition-all group',
        isDragging ? 'opacity-40' : '',
        selected ? 'bg-primary-light border-primary-border' : 'border-transparent hover:bg-surface-2'
      )}
    >
      <div {...attributes} {...listeners} aria-label="Réordonner"
        className="pl-2 py-2.5 text-text-4 hover:text-text-2 cursor-grab active:cursor-grabbing shrink-0">
        <GripVertical size={11} />
      </div>
      <button onClick={onSelect} className="flex items-center gap-2 flex-1 py-2 pr-1 min-w-0 text-left">
        <div className={cn(
          'w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-bold shrink-0',
          selected ? 'bg-primary/20 text-primary' : 'bg-surface-2 text-text-3'
        )}>{num}</div>
        <div className="min-w-0">
          <div className="text-[9px] text-text-4 uppercase tracking-wide flex items-center gap-0.5">
            <SlideTypeIcon icon={icon} size={8} /> {typeName}
          </div>
          <div className={cn('text-[11.5px] font-semibold truncate', selected ? 'text-primary' : 'text-text-1')}>
            {title}
          </div>
        </div>
      </button>
      <button
        onClick={e => { e.stopPropagation(); onDelete() }}
        aria-label="Supprimer"
        className="opacity-0 group-hover:opacity-100 mr-1.5 w-5 h-5 flex items-center justify-center rounded text-text-4 hover:text-danger hover:bg-danger-light transition-all shrink-0"
      >
        <X size={10} />
      </button>
    </div>
  )
}