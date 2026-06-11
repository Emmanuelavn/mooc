'use client'
import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { Slide, AccentColor, ACCENT_COLORS } from '@/lib/types'
import { useAdminStore } from '@/store/adminStore'
import { cn } from '@/lib/utils'
import { FormField, FormInput, FormTextarea, FormHint } from '../../FormPrimitives'

interface Props { slide: Slide; idx: number }

export default function HeroForm({ slide, idx }: Props) {
  const { updateSlide } = useAdminStore()
  const mounted = useRef(false)
  const { register, watch, setValue } = useForm({
    defaultValues: {
      titre: slide.titre || '',
      heroHighlight: slide.heroHighlight || '',
      heroDesc: slide.heroDesc || '',
      guideBub: slide.guideBub || '',
      accent: slide.accent || 'green',
    },
  })

  const values = watch()
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return }
    const t = setTimeout(() => updateSlide(idx, values), 300)
    return () => clearTimeout(t)
  }, [JSON.stringify(values)]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-4">
      <FormField label="Titre de la slide *">
        <FormInput {...register('titre')} placeholder="Ex : Bienvenue dans cette formation" />
        <FormHint>→ Titre principal affiché en grand sur la slide d'accueil</FormHint>
      </FormField>
      <FormField label="Mot à mettre en évidence">
        <FormInput {...register('heroHighlight')} placeholder="Ex : RGPD" />
        <FormHint>→ Ce mot sera coloré en vert dans le titre</FormHint>
      </FormField>
      <FormField label="Description de la formation">
        <FormTextarea {...register('heroDesc')} placeholder="Ex : Cette formation vous permettra de..." rows={3} />
      </FormField>
      <FormField label="Bulle du guide">
        <FormTextarea {...register('guideBub')} placeholder="Ex : Bienvenue ! Je vais vous guider pas à pas." rows={2} />
      </FormField>
      <FormField label="Couleur accent">
        <div className="flex gap-2">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => { setValue('accent', c.id as AccentColor); updateSlide(idx, { ...values, accent: c.id as AccentColor }) }}
              aria-label={`Couleur ${c.label}`}
              className={cn(
                'w-7 h-7 rounded-lg border-2 transition-all flex items-center justify-center text-xs font-bold',
                values.accent === c.id ? 'border-slate-900 scale-110' : 'border-transparent'
              )}
              style={{ background: c.hex }}
              title={c.label}
            >
              {values.accent === c.id ? '✓' : ''}
            </button>
          ))}
        </div>
      </FormField>
    </div>
  )
}
