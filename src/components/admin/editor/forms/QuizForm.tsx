'use client'
import { useEffect, useRef, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Slide, Reponse } from '@/lib/types'
import { useAdminStore } from '@/store/adminStore'
import { FormField, FormInput, FormTextarea, FormHint, FormSection } from '../../FormPrimitives'

interface Props { slide: Slide; idx: number }

export default function QuizForm({ slide, idx }: Props) {
  const { updateSlide } = useAdminStore()
  const mounted = useRef(false)
  const [titre, setTitre] = useState(slide.titre || '')
  const [question, setQuestion] = useState(slide.question || '')
  const [guideBub, setGuideBub] = useState(slide.guideBub || '')
  const [points, setPoints] = useState(slide.points || 20)
  const [reponses, setReponses] = useState<Reponse[]>(
    slide.reponses || [
      { texte: '', correct: true, feedback: '' },
      { texte: '', correct: false, feedback: '' },
      { texte: '', correct: false, feedback: '' },
    ]
  )

  function save(overrideReponses?: Reponse[]) {
    updateSlide(idx, { titre, question, guideBub, points, reponses: overrideReponses ?? reponses })
  }
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const t = setTimeout(save, 400); return () => clearTimeout(t)
  }, [titre, question, guideBub, points, JSON.stringify(reponses)]) // eslint-disable-line react-hooks/exhaustive-deps

  function updateReponse(i: number, field: keyof Reponse, val: string | boolean) {
    const next = reponses.map((r, j) => {
      if (j !== i) return field === 'correct' && val === true ? { ...r, correct: false } : r
      return { ...r, [field]: val }
    })
    setReponses(next)
  }
  function addReponse() {
    if (reponses.length >= 5) return
    setReponses([...reponses, { texte: '', correct: false, feedback: '' }])
  }
  function removeReponse(i: number) {
    if (reponses.length <= 2) return
    setReponses(reponses.filter((_, j) => j !== i))
  }

  return (
    <div className="space-y-4">
      <FormField label="Titre du slide *">
        <FormInput value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex : Quiz — Le RGPD" />
      </FormField>
      <FormField label="Question *">
        <FormTextarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ex : Que signifie RGPD ?" rows={2} />
      </FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Points si bonne réponse">
          <FormInput type="number" value={points} onChange={e => setPoints(parseInt(e.target.value) || 20)} min={1} max={100} />
        </FormField>
        <FormField label="Bulle du guide">
          <FormInput value={guideBub} onChange={e => setGuideBub(e.target.value)} placeholder="À vous de jouer !" />
        </FormField>
      </div>

      <div>
        <FormSection>Réponses — cochez la correcte</FormSection>
        <FormHint>→ Sélectionnez exactement une réponse correcte</FormHint>
        <div className="space-y-2 mt-2">
          {reponses.map((r, i) => (
            <div key={i} className={
              `bg-white border rounded-lg p-3 space-y-2 transition-colors ${r.correct ? 'border-emerald-200 ring-1 ring-emerald-100' : 'border-slate-200'}`
            }>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correct"
                  checked={r.correct}
                  onChange={() => updateReponse(i, 'correct', true)}
                  aria-label={`Réponse ${['A','B','C','D','E'][i]} correcte`}
                  className="accent-emerald-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex-1">
                  Réponse {['A','B','C','D','E'][i]} {r.correct && <span className="text-emerald-600">✓ Correcte</span>}
                </span>
                <button onClick={() => removeReponse(i)} disabled={reponses.length <= 2} aria-label="Supprimer la réponse"
                  className="text-slate-300 hover:text-red-500 disabled:opacity-20 transition-colors">
                  <Trash2 size={12} />
                </button>
              </div>
              <FormInput value={r.texte} onChange={e => updateReponse(i, 'texte', e.target.value)} placeholder={`Texte de la réponse ${['A','B','C','D','E'][i]}`} />
              <FormInput value={r.feedback || ''} onChange={e => updateReponse(i, 'feedback', e.target.value)} placeholder="Explication affichée après (optionnel)" className="text-[11.5px]" />
            </div>
          ))}
        </div>
        {reponses.length < 5 && (
          <button onClick={addReponse} className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dashed border-slate-200 text-[11px] text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all">
            <Plus size={12} /> Ajouter une réponse
          </button>
        )}
      </div>
    </div>
  )
}
