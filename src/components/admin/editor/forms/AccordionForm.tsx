'use client'
import { useEffect, useRef, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Slide, AccordionItem } from '@/lib/types'
import { useAdminStore } from '@/store/adminStore'
import { FormField, FormInput, FormTextarea, FormSection } from '../../FormPrimitives'

interface Props { slide: Slide; idx: number }

export default function AccordionForm({ slide, idx }: Props) {
  const { updateSlide } = useAdminStore()
  const mounted = useRef(false)
  const [titre, setTitre] = useState(slide.titre || '')
  const [introTxt, setIntroTxt] = useState(slide.introTxt || '')
  const [guideBub, setGuideBub] = useState(slide.guideBub || '')
  const [items, setItems] = useState<AccordionItem[]>(
    (slide.items as AccordionItem[]) || [{ em: '📌', titre: '', contenu: '' }]
  )

  function save(overrideItems?: AccordionItem[]) {
    updateSlide(idx, { titre, introTxt, guideBub, items: overrideItems ?? items })
  }

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const t = setTimeout(save, 400); return () => clearTimeout(t)
  }, [titre, introTxt, guideBub, JSON.stringify(items)]) // eslint-disable-line react-hooks/exhaustive-deps

  function addItem() {
    const next = [...items, { em: '📌', titre: '', contenu: '' }]
    setItems(next); save(next)
  }
  function removeItem(i: number) {
    const next = items.filter((_, j) => j !== i)
    setItems(next); save(next)
  }
  function updateItem(i: number, field: keyof AccordionItem, val: string) {
    const next = items.map((it, j) => j === i ? { ...it, [field]: val } : it)
    setItems(next)
  }

  return (
    <div className="space-y-4">
      <FormField label="Titre *"><FormInput value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex : Les obligations légales" /></FormField>
      <FormField label="Texte d'introduction"><FormTextarea value={introTxt} onChange={e => setIntroTxt(e.target.value)} placeholder="Explorez chaque section..." rows={2} /></FormField>
      <FormField label="Bulle du guide"><FormTextarea value={guideBub} onChange={e => setGuideBub(e.target.value)} placeholder="Explorez chaque élément !" rows={2} /></FormField>

      <div>
        <FormSection>Sections ({items.length})</FormSection>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Section {i + 1}</span>
                <button onClick={() => removeItem(i)} aria-label="Supprimer la section" className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={12} /></button>
              </div>
              <div className="grid grid-cols-[60px_1fr] gap-2">
                <FormField label="Emoji"><FormInput value={it.em} onChange={e => updateItem(i, 'em', e.target.value)} placeholder="📌" /></FormField>
                <FormField label="Titre"><FormInput value={it.titre} onChange={e => updateItem(i, 'titre', e.target.value)} placeholder="Ex : Article 5" /></FormField>
              </div>
              <FormField label="Contenu">
                <FormTextarea value={it.contenu} onChange={e => updateItem(i, 'contenu', e.target.value)} placeholder="Description développée..." rows={2} />
              </FormField>
            </div>
          ))}
        </div>
        <button onClick={addItem} className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dashed border-slate-200 text-[11px] text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all">
          <Plus size={12} /> Ajouter une section
        </button>
      </div>
    </div>
  )
}
