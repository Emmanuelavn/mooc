'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Copy, ExternalLink, Check, BookOpen, Link2, Mail, Smartphone, Info } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'
import { encodeFormation, buildShareUrl } from '@/lib/lzstring'
import { upsertFormation } from '@/lib/db'
import { cn } from '@/lib/utils'
import FormationAvatar from '@/components/FormationAvatar'

export default function PublishPanel() {
  const { formations, lastEditedId, setPanel } = useAdminStore()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)

  useEffect(() => {
    if (lastEditedId && formations.find(f => f.id === lastEditedId)) {
      setSelectedId(lastEditedId)
    } else if (formations.length === 1) {
      setSelectedId(formations[0].id)
    }
  }, [lastEditedId, formations])

  const selected = formations.find(f => f.id === selectedId)

  function getCode() {
    if (!selected) return ''
    return encodeFormation({
      formation: { id: selected.id, titre: selected.titre, sousTitre: selected.sousTitre, guide: selected.guide, badges: selected.badges, couleur: selected.couleur, seuil: selected.seuil },
      slides: selected.slides,
    })
  }

  function copy(type: 'code' | 'link') {
    if (!selected) return
    const code = getCode()
    const text = type === 'link' ? buildShareUrl(code) : code
    const doWrite = (t: string) => {
      navigator.clipboard.writeText(t).then(() => {
        setCopied(type)
        upsertFormation({ ...selected, publie: true })
        setTimeout(() => setCopied(null), 2500)
      }).catch(() => {
        const ta = document.createElement('textarea')
        ta.value = t
        ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0'
        document.body.appendChild(ta)
        ta.focus(); ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
        setCopied(type)
        upsertFormation({ ...selected, publie: true })
        setTimeout(() => setCopied(null), 2500)
      })
    }
    doWrite(text)
  }

  const code = selected ? getCode() : ''
  const shareUrl = selected && code ? buildShareUrl(code) : ''

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-7 pt-7 pb-5 border-b border-border bg-white shrink-0">
        <h1 className="text-[22px] font-semibold text-text-1 tracking-tight">Publier une formation</h1>
        <p className="text-[13px] text-text-3 mt-0.5">
          Générez un lien ou un code et partagez-le avec vos apprenants
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-7 py-6 space-y-6">

        {/* Étape 1 */}
        <div>
          <StepHeader n={1} title="Choisissez la formation à partager" />
          {formations.length === 0 ? (
            <div className="bg-surface rounded-lg border border-border p-8 text-center">
              <BookOpen size={32} className="text-text-4 mx-auto mb-3" />
              <p className="text-[13px] text-text-2">Aucune formation à publier.</p>
              <button onClick={() => setPanel('formations')} className="mt-3 text-[12px] text-primary hover:underline">
                Créer une formation →
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {formations.map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedId(f.id)}
                  aria-pressed={selectedId === f.id}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 rounded-lg border text-left transition-all',
                    selectedId === f.id
                      ? 'bg-primary-light border-primary-border ring-1 ring-primary/20'
                      : 'bg-white border-border hover:border-primary-border'
                  )}
                >
                  <FormationAvatar titre={f.titre} couleur={f.couleur} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold text-text-1 truncate">{f.titre || 'Sans titre'}</div>
                    <div className="text-[11px] text-text-3">{f.slides?.length || 0} slides</div>
                  </div>
                  {f.publie && (
                    <span className="text-[10px] font-semibold text-success bg-success-light border border-success-border/40 px-2 py-0.5 rounded-full shrink-0">
                      Déjà publiée
                    </span>
                  )}
                  {selectedId === f.id && <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Étape 2 */}
        {selected && (
          <div className="space-y-4">
            <StepHeader n={2} title="Copiez et partagez" />

            {/* Lien direct */}
            <div className="bg-surface rounded-lg border border-border p-5 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-md bg-primary-light border border-primary-border/40 flex items-center justify-center shrink-0">
                  <Link2 size={15} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold text-text-1">Lien direct</span>
                    <span className="text-[10px] font-bold text-primary bg-primary-light border border-primary-border/40 px-1.5 py-0.5 rounded-full">Recommandé</span>
                  </div>
                  <p className="text-[11px] text-text-3 mt-0.5">
                    Envoyez ce lien par email ou WhatsApp — un clic et la formation se lance.
                  </p>
                </div>
              </div>
              <div className="bg-surface-2 border border-border rounded-md px-3 py-2.5 text-[11px] text-primary font-mono break-all leading-relaxed cursor-text select-all">
                {shareUrl || '—'}
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => copy('link')}
                  className={cn(
                    'flex items-center gap-1.5 px-3.5 h-9 rounded-md text-[12px] font-semibold transition-all',
                    copied === 'link'
                      ? 'bg-success-light border border-success-border text-success'
                      : 'bg-primary text-primary-foreground hover:bg-primary-hover'
                  )}
                >
                  {copied === 'link' ? <span className="flex items-center gap-1.5"><Check size={12} /> Copié !</span> : <span className="flex items-center gap-1.5"><Copy size={12} /> Copier le lien</span>}
                </button>
                {shareUrl && (
                  <a
                    href={shareUrl} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 px-3.5 h-9 rounded-md text-[12px] font-semibold border border-border text-text-2 hover:bg-surface-2 transition-colors"
                  >
                    <ExternalLink size={12} /> Tester
                  </a>
                )}
                {shareUrl && (
                  <a
                    href={`mailto:?subject=${encodeURIComponent('Formation : ' + selected.titre)}&body=${encodeURIComponent('Bonjour,\n\nVeuillez suivre cette formation :\n\n' + shareUrl + '\n\nBonne formation !')}`}
                    className="flex items-center gap-1.5 px-3.5 h-9 rounded-md text-[12px] font-semibold border border-border text-text-2 hover:bg-surface-2 transition-colors"
                  >
                    <Mail size={12} /> Email
                  </a>
                )}
              </div>
            </div>

            {/* Code brut */}
            <div className="bg-surface rounded-lg border border-border p-5 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-md bg-surface-2 border border-border flex items-center justify-center shrink-0">
                  <Smartphone size={15} className="text-text-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[13px] font-semibold text-text-1">Code brut</span>
                  <p className="text-[11px] text-text-3 mt-0.5">
                    Utile si le lien est tronqué (SMS, certains emails). L'apprenant colle ce code dans l'espace apprenant.
                  </p>
                </div>
              </div>
              <div className="bg-surface-2 border border-border rounded-md p-3 font-mono text-[10px] text-primary break-all leading-relaxed max-h-20 overflow-y-auto">
                {code}
              </div>
              <button
                onClick={() => copy('code')}
                className={cn(
                  'flex items-center gap-1.5 px-3.5 h-9 rounded-md text-[12px] font-semibold transition-all',
                  copied === 'code'
                    ? 'bg-success-light border border-success-border text-success'
                    : 'bg-surface-2 border border-border text-text-2 hover:bg-surface'
                )}
              >
                {copied === 'code' ? <span className="flex items-center gap-1.5"><Check size={12} /> Copié !</span> : <span className="flex items-center gap-1.5"><Copy size={12} /> Copier le code</span>}
              </button>
            </div>

            {/* Info */}
            <div className="flex items-start gap-2.5 bg-primary-light border border-primary-border/40 rounded-lg px-5 py-4">
              <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <Info size={13} className="text-primary" />
              </div>
              <p className="text-[12px] text-text-2 leading-relaxed">
                <b>Aucun compte requis</b> pour les apprenants — ils ouvrent le lien et commencent directement. La progression est sauvegardée dans leur navigateur.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function StepHeader({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[11px] font-bold shrink-0">{n}</div>
      <h2 className="text-[14px] font-semibold text-text-1">{title}</h2>
    </div>
  )
}