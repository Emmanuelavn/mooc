'use client'
import { create } from 'zustand'
import { Formation, Slide } from '@/lib/types'
import { getFormations, upsertFormation, deleteFormation } from '@/lib/db'
import { generateId } from '@/lib/utils'

type Panel = 'dashboard' | 'formations' | 'editor' | 'publier' | 'analytics' | 'aide'

interface AdminStore {
  formations: Formation[]
  activePanel: Panel
  editingId: string | null
  lastEditedId: string | null
  editingSlideIdx: number
  dirty: boolean
  showCreateModal: boolean

  // Actions
  loadFormations: () => void
  setPanel: (panel: Panel) => void
  openPublish: (id: string) => void
  openEditor: (id: string) => void
  closeEditor: () => void
  setDirty: (v: boolean) => void
  openCreateModal: () => void
  closeCreateModal: () => void

  createFormation: () => string
  saveFormation: (data: Partial<Formation>) => void
  removeFormation: (id: string) => void

  addSlide: (type: Slide['type']) => void
  updateSlide: (idx: number, data: Partial<Slide>) => void
  deleteSlide: (idx: number) => void
  reorderSlides: (from: number, to: number) => void
  setEditingSlide: (idx: number) => void
}

export const useAdminStore = create<AdminStore>((set, get) => ({
  formations: [],
  activePanel: 'dashboard',
  editingId: null,
  lastEditedId: null,
  editingSlideIdx: -1,
  dirty: false,
  showCreateModal: false,

  loadFormations: () => {
    set({ formations: getFormations() })
  },

  setPanel: (panel) => set({ activePanel: panel }),

  openCreateModal: () => set({ showCreateModal: true }),
  closeCreateModal: () => set({ showCreateModal: false }),

  openPublish: (id) => set({ lastEditedId: id, activePanel: 'publier' }),

  openEditor: (id) => set({ editingId: id, lastEditedId: id, activePanel: 'editor', editingSlideIdx: -1, dirty: false }),

  closeEditor: () => {
    const { editingId, formations } = get()
    const f = formations.find(x => x.id === editingId)
    // Formation jamais sauvegardée (titre vide + aucun slide) → la supprimer automatiquement
    if (f && !f.titre.trim() && f.slides.length === 0) {
      deleteFormation(f.id)
      set({ formations: formations.filter(x => x.id !== editingId), editingId: null, activePanel: 'formations', editingSlideIdx: -1, dirty: false })
    } else {
      set({ editingId: null, activePanel: 'formations', editingSlideIdx: -1, dirty: false })
    }
  },

  setDirty: (v) => set({ dirty: v }),

  createFormation: () => {
    const id = generateId()
    const formation: Formation = {
      id,
      titre: '',
      sousTitre: '',
      guide: { emoji: '👨‍💼', nom: 'Guide', role: '' },
      seuil: 70,
      badges: [],
      couleur: 'green',
      emoji: '📚',
      slides: [],
      publie: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    upsertFormation(formation)
    set((state) => ({ formations: [formation, ...state.formations] }))
    return id
  },

  saveFormation: (data) => {
    const { editingId, formations } = get()
    if (!editingId) return
    const idx = formations.findIndex((f) => f.id === editingId)
    if (idx < 0) return
    const updated = { ...formations[idx], ...data, updatedAt: Date.now() }
    upsertFormation(updated)
    const next = [...formations]
    next[idx] = updated
    set({ formations: next, dirty: false })
  },

  removeFormation: (id) => {
    deleteFormation(id)
    set((state) => ({ formations: state.formations.filter((f) => f.id !== id) }))
  },

  addSlide: (type) => {
    const { editingId, formations } = get()
    if (!editingId) return
    const idx = formations.findIndex((f) => f.id === editingId)
    if (idx < 0) return
    const newSlide: Slide = {
      id: generateId(),
      type,
      titre: '',
      accent: formations[idx].couleur || 'green',
    }
    const next = [...formations]
    next[idx] = { ...next[idx], slides: [...(next[idx].slides || []), newSlide], updatedAt: Date.now() }
    upsertFormation(next[idx])
    set({ formations: next, editingSlideIdx: next[idx].slides.length - 1, dirty: true })
  },

  updateSlide: (slideIdx, data) => {
    const { editingId, formations } = get()
    if (!editingId) return
    const fIdx = formations.findIndex((f) => f.id === editingId)
    if (fIdx < 0) return
    const slides = [...formations[fIdx].slides]
    slides[slideIdx] = { ...slides[slideIdx], ...data }
    const next = [...formations]
    next[fIdx] = { ...next[fIdx], slides, updatedAt: Date.now() }
    upsertFormation(next[fIdx])
    set({ formations: next, dirty: true })
  },

  deleteSlide: (slideIdx) => {
    const { editingId, formations, editingSlideIdx } = get()
    if (!editingId) return
    const fIdx = formations.findIndex((f) => f.id === editingId)
    if (fIdx < 0) return
    const slides = formations[fIdx].slides.filter((_, i) => i !== slideIdx)
    const next = [...formations]
    next[fIdx] = { ...next[fIdx], slides, updatedAt: Date.now() }
    upsertFormation(next[fIdx])
    const newEditIdx = editingSlideIdx >= slides.length ? slides.length - 1 : editingSlideIdx
    set({ formations: next, editingSlideIdx: Math.max(-1, newEditIdx), dirty: true })
  },

  reorderSlides: (from, to) => {
    const { editingId, formations, editingSlideIdx } = get()
    if (!editingId) return
    const fIdx = formations.findIndex((f) => f.id === editingId)
    if (fIdx < 0) return
    const slides = [...formations[fIdx].slides]
    const [moved] = slides.splice(from, 1)
    slides.splice(to, 0, moved)
    let newEditIdx = editingSlideIdx
    if (editingSlideIdx === from) newEditIdx = to
    else if (editingSlideIdx > from && editingSlideIdx <= to) newEditIdx--
    else if (editingSlideIdx < from && editingSlideIdx >= to) newEditIdx++
    const next = [...formations]
    next[fIdx] = { ...next[fIdx], slides, updatedAt: Date.now() }
    upsertFormation(next[fIdx])
    set({ formations: next, editingSlideIdx: newEditIdx, dirty: true })
  },

  setEditingSlide: (idx) => set({ editingSlideIdx: idx }),
}))
