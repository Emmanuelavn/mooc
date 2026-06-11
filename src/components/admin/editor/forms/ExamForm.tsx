'use client'
import { useEffect, useRef, useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { Slide, ExamQuestion, Reponse } from '@/lib/types'
import { useAdminStore } from '@/store/adminStore'
import { FormField, FormInput, FormTextarea, FormSection } from '../../FormPrimitives'

interface Props { slide: Slide; idx: number }

export default function ExamForm({ slide, idx }: Props) {
  const { updateSlide } = useAdminStore()
  const mounted = useRef(false)
  const [titre, setTitre] = useState(slide.titre || '')
  const [guideBub, setGuideBub] = useState(slide.guideBub || '')
  const [dureeMin, setDureeMin] = useState(slide.dureeMin || 0)
  const [questions, setQuestions] = useState<ExamQuestion[]>(
    slide.questions || [{ q: '', d: '', reponses: [{ texte: '', correct: true, feedback: '' }, { texte: '', correct: false, feedback: '' }] }]
  )
  const [expanded, setExpanded] = useState<number[]>([0])

  function save(q?: ExamQuestion[]) {
    updateSlide(idx, { titre, guideBub, dureeMin, questions: q ?? questions })
  }
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const t = setTimeout(save, 400); return () => clearTimeout(t)
  }, [titre, guideBub, dureeMin, JSON.stringify(questions)]) // eslint-disable-line react-hooks/exhaustive-deps

  function addQuestion() {
    const n = [...questions, { q: '', d: '', reponses: [{ texte: '', correct: true, feedback: '' }, { texte: '', correct: false, feedback: '' }] }]
    setQuestions(n); setExpanded([...expanded, n.length - 1])
  }
  function removeQuestion(qi: number) {
    if (questions.length <= 1) return
    const n = questions.filter((_, j) => j !== qi); setQuestions(n)
  }
  function updateQ(qi: number, field: 'q' | 'd', val: string) {
    setQuestions(questions.map((q, j) => j === qi ? { ...q, [field]: val } : q))
  }
  function updateReponse(qi: number, ri: number, field: keyof Reponse, val: string | boolean) {
    setQuestions(questions.map((q, j) => {
      if (j !== qi) return q
      const reponses = q.reponses.map((r, k) => {
        if (k !== ri) return field === 'correct' && val === true ? { ...r, correct: false } : r
        return { ...r, [field]: val }
      })
      return { ...q, reponses }
    }))
  }
  function addReponse(qi: number) {
    if (questions[qi].reponses.length >= 5) return
    setQuestions(questions.map((q, j) => j === qi ? { ...q, reponses: [...q.reponses, { texte: '', correct: false, feedback: '' }] } : q))
  }
  function removeReponse(qi: number, ri: number) {
    setQuestions(questions.map((q, j) => j === qi ? { ...q, reponses: q.reponses.filter((_, k) => k !== ri) } : q))
  }

  return (
    <div className="space-y-4">
      <FormField label="Titre *"><FormInput value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex : Évaluation finale" /></FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Durée limite (min — 0 = illimité)">
          <FormInput type="number" value={dureeMin} onChange={e => setDureeMin(parseInt(e.target.value) || 0)} min={0} />
        </FormField>
        <FormField label="Bulle du guide">
          <FormInput value={guideBub} onChange={e => setGuideBub(e.target.value)} placeholder="Évaluation finale !" />
        </FormField>
      </div>

      <div>
        <FormSection>Questions ({questions.length}) — 15 pts chacune</FormSection>
        <div className="space-y-2">
          {questions.map((q, qi) => (
            <div key={qi} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div
                className="flex items-center justify-between px-3 py-2.5 cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => setExpanded(expanded.includes(qi) ? expanded.filter(x => x !== qi) : [...expanded, qi])}
              >
                <span className="text-[11px] font-semibold text-slate-600">
                  Q{qi + 1} — {q.q || <span className="text-slate-400 italic">Sans titre</span>}
                </span>
                <div className="flex items-center gap-1.5">
                  <button onClick={e => { e.stopPropagation(); removeQuestion(qi) }} aria-label="Supprimer la question"
                    disabled={questions.length <= 1}
                    className="text-slate-300 hover:text-red-500 disabled:opacity-20 disabled:pointer-events-none transition-colors"><Trash2 size={11} /></button>
                  {expanded.includes(qi) ? <ChevronUp size={13} className="text-slate-400" /> : <ChevronDown size={13} className="text-slate-400" />}
                </div>
              </div>

              {expanded.includes(qi) && (
                <div className="px-3 pb-3 space-y-3 border-t border-slate-100">
                  <FormField label="Question *"><FormTextarea value={q.q} onChange={e => updateQ(qi, 'q', e.target.value)} placeholder="Question posée à l'apprenant" rows={2} /></FormField>
                  <FormField label="Contexte (optionnel)"><FormInput value={q.d || ''} onChange={e => updateQ(qi, 'd', e.target.value)} placeholder="Situation, mise en contexte..." /></FormField>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">Réponses — cochez la correcte</p>
                    <div className="space-y-1.5">
                      {q.reponses.map((r, ri) => (
                        <div key={ri} className={`flex items-center gap-2 p-2 rounded-lg border ${r.correct ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200'}`}>
                          <input type="radio" name={`q${qi}-correct`} checked={r.correct} onChange={() => updateReponse(qi, ri, 'correct', true)} aria-label={`Réponse ${['A','B','C','D','E'][ri]} correcte`} className="accent-emerald-500 w-3.5 h-3.5 cursor-pointer shrink-0" />
                          <FormInput value={r.texte} onChange={e => updateReponse(qi, ri, 'texte', e.target.value)} placeholder={`Réponse ${['A','B','C','D','E'][ri]}`} className="flex-1 py-1 text-[11.5px]" />
                          <button onClick={() => removeReponse(qi, ri)} disabled={q.reponses.length <= 2} aria-label="Supprimer la réponse"
                            className="text-slate-300 hover:text-red-500 disabled:opacity-20 transition-colors shrink-0"><Trash2 size={11} /></button>
                        </div>
                      ))}
                    </div>
                    {q.reponses.length < 5 && (
                      <button onClick={() => addReponse(qi)} className="mt-1.5 w-full flex items-center justify-center gap-1 py-1.5 rounded border border-dashed border-slate-200 text-[10px] text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all">
                        <Plus size={10} /> Réponse
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <button onClick={addQuestion} className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dashed border-slate-200 text-[11px] text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all">
          <Plus size={12} /> Ajouter une question
        </button>
      </div>
    </div>
  )
}
