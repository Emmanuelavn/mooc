'use client'
import { useEffect, useRef, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Slide, BulletItem } from '@/lib/types'
import { useAdminStore } from '@/store/adminStore'
import { FormField, FormInput, FormTextarea, FormSection } from '../../FormPrimitives'

interface Props { slide: Slide; idx: number; type: 'bullets' | 'recap' }

export default function BulletsForm({ slide, idx, type }: Props) {
  const { updateSlide } = useAdminStore()
  const mounted = useRef(false)
  const [titre, setTitre] = useState(slide.titre || '')
  const [introTxt, setIntroTxt] = useState(slide.introTxt || '')
  const [guideBub, setGuideBub] = useState(slide.guideBub || '')
  const [items, setItems] = useState<BulletItem[]>(
    (slide.items as BulletItem[]) || [{ em: type === 'bullets' ? '✅' : '📌', texte: '' }]
  )

  function save(overrideItems?: BulletItem[]) {
    updateSlide(idx, { titre, introTxt, guideBub, items: overrideItems ?? items })
  }
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const t = setTimeout(save, 400); return () => clearTimeout(t)
  }, [titre, introTxt, guideBub, JSON.stringify(items)]) // eslint-disable-line react-hooks/exhaustive-deps

  function addItem() { const n = [...items, { em: type === 'bullets' ? '✅' : '📌', texte: '' }]; setItems(n); save(n) }
  function removeItem(i: number) { const n = items.filter((_, j) => j !== i); setItems(n); save(n) }
  function updateItem(i: number, field: keyof BulletItem, val: string) {
    setItems(items.map((it, j) => j === i ? { ...it, [field]: val } : it))
  }

  return (
    <div className="space-y-4">
      <FormField label="Titre *"><FormInput value={titre} onChange={e => setTitre(e.target.value)} placeholder={type === 'bullets' ? 'Ex : Points essentiels' : 'Ex : Ce qu\'il faut retenir'} /></FormField>
      <FormField label="Texte d'introduction"><FormTextarea value={introTxt} onChange={e => setIntroTxt(e.target.value)} rows={2} /></FormField>
      <FormField label="Bulle du guide"><FormInput value={guideBub} onChange={e => setGuideBub(e.target.value)} placeholder={type === 'bullets' ? 'Lisez bien chaque point !' : 'Consolidons avant de continuer.'} /></FormField>
      <div>
        <FormSection>Points ({items.length})</FormSection>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="flex items-center gap-2">
              <FormInput value={it.em} onChange={e => updateItem(i, 'em', e.target.value)} className="w-12 text-center" placeholder="✅" />
              <FormInput value={it.texte} onChange={e => updateItem(i, 'texte', e.target.value)} placeholder="Texte du point..." className="flex-1" />
              <button onClick={() => removeItem(i)} aria-label="Supprimer le point" className="text-slate-300 hover:text-red-500 transition-colors shrink-0"><Trash2 size={12} /></button>
            </div>
          ))}
        </div>
        <button onClick={addItem} className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dashed border-slate-200 text-[11px] text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all">
          <Plus size={12} /> Ajouter un point
        </button>
      </div>
    </div>
  )
}
