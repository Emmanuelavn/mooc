'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ClipboardPaste, GraduationCap, Shield, Zap, Lock, Play } from 'lucide-react'
import { usePlayerStore } from '@/store/playerStore'
import { decodeFormation, encodeFormation } from '@/lib/lzstring'
import { PLATFORM } from '@/lib/config'
import { cn } from '@/lib/utils'
import { MOOC_BEGEAF } from '@/lib/seeds/moocBegeaf'
import ResumeNotification from './ResumeNotification'

const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number]

const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 20 } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }

const FEATURES = [
  { icon: <Zap size={13} />, label: 'Lancement instantané' },
  { icon: <Shield size={13} />, label: '100% privé, aucun compte' },
  { icon: <Lock size={13} />, label: 'Progression sauvegardée' },
]

export default function EntryScreen() {
  const { launchFormation } = usePlayerStore()
  const [code, setCode] = useState(''); const [error, setError] = useState(''); const [info, setInfo] = useState(''); const [loading, setLoading] = useState(false)

  function handleDemo() {
    const payload = { formation: { id: MOOC_BEGEAF.id, titre: MOOC_BEGEAF.titre, sousTitre: MOOC_BEGEAF.sousTitre, guide: MOOC_BEGEAF.guide, badges: MOOC_BEGEAF.badges, couleur: MOOC_BEGEAF.couleur, seuil: MOOC_BEGEAF.seuil }, slides: MOOC_BEGEAF.slides }
    launchFormation(payload, encodeFormation(payload))
  }
  async function handlePaste() { setInfo(''); setError(''); if (navigator.clipboard?.readText && window.isSecureContext) { try { setCode((await navigator.clipboard.readText()).trim()) } catch { focusAndSelect(); setInfo('Cliquez dans le champ puis appuyez sur Ctrl+V.') } } else { focusAndSelect(); setInfo('Cliquez dans le champ puis appuyez sur Ctrl+V (ou ⌘V sur Mac).') } }
  function focusAndSelect() { const ta = document.getElementById('code-input') as HTMLTextAreaElement | null; if (ta) { ta.focus(); ta.select() } }
  function handleLaunch() { setError(''); setInfo(''); if (!code.trim()) { setError('Collez votre code de formation pour continuer.'); return }; setLoading(true); setTimeout(() => { const data = decodeFormation(code.trim()); setLoading(false); if (!data) { setError('Code invalide. Assurez-vous de tout avoir copié.'); return }; launchFormation(data, code.trim()) }, 280) }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="relative h-14 flex items-center justify-between px-5 border-b border-[#E2E8F0] shrink-0 bg-white">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#2563EB] rounded-md flex items-center justify-center"><GraduationCap size={14} className="text-white" /></div>
          <span className="font-semibold text-[14px] text-[#0F172A]">{PLATFORM.shortName}</span>
          <span className="text-[10px] text-[#94A3B8] font-medium uppercase tracking-wider">LMS</span>
        </div>
        <Link href="/" className="flex items-center gap-1.5 h-7 px-2.5 rounded text-[11px] font-medium text-[#94A3B8] border border-[#E2E8F0] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">Administration</Link>
      </header>

      <div className="relative flex-1 flex items-center justify-center px-5 py-12">
        <motion.div className="w-full max-w-[400px]" variants={stagger} initial="hidden" animate="show">

          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[#DBEAFE] rounded-xl flex items-center justify-center"><GraduationCap size={28} className="text-[#2563EB]" /></div>
          </motion.div>

          <motion.div variants={fadeUp} className="text-center mb-6">
            <h1 className="text-[28px] font-bold text-[#0F172A] tracking-tight leading-tight">Votre formation<br /><span className="text-[#2563EB]">vous attend</span></h1>
            <p className="text-[14px] text-[#475569] mt-2 leading-relaxed max-w-sm mx-auto">Entrez le code reçu de votre administrateur pour démarrer instantanément.</p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <ResumeNotification onLaunch={(formationId) => { const progKey = `lms-prog-${formationId}`; const data = localStorage.getItem(progKey); if (data) { const { code } = JSON.parse(data); if (code) { const decoded = decodeFormation(code); if (decoded) launchFormation(decoded, code) } } }} />
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white border border-[#E2E8F0] rounded-lg p-5 space-y-3.5">
            <div className="space-y-1.5">
              <label htmlFor="code-input" className="block text-[11px] font-medium text-[#475569] uppercase tracking-wider">Code de formation</label>
              <textarea id="code-input" value={code} onChange={e => { setCode(e.target.value); setError(''); setInfo('') }} onKeyDown={e => e.key === 'Enter' && e.ctrlKey && handleLaunch()} rows={3} placeholder="Collez ici le code reçu de votre administrateur…" aria-invalid={!!error}
                className={cn('w-full bg-[#F1F5F9] border rounded-md px-3 py-2.5 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] font-mono outline-none resize-none transition-colors leading-relaxed', error ? 'border-[#DC2626] focus:border-[#DC2626]' : 'border-[#E2E8F0] focus:border-[#2563EB]')} />
              {error && <p className="text-[12px] text-[#DC2626] flex items-start gap-1.5" role="alert">{error}</p>}
              {info && <p className="text-[12px] text-[#2563EB] flex items-start gap-1.5">{info}</p>}
            </div>

            <button onClick={handleLaunch} disabled={loading} className="w-full h-10 rounded-md text-[13px] font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? <span className="flex items-center gap-2"><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Décodage…</span> : <><ArrowRight size={14} /> Lancer la formation</>}
            </button>

            <button onClick={handlePaste} className="w-full h-9 rounded-md text-[12px] font-medium border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors flex items-center justify-center gap-2">
              <ClipboardPaste size={12} /> Coller depuis le presse-papier
            </button>

            <button onClick={handleDemo} className="w-full h-9 rounded-md text-[12px] font-medium border border-[#6EE7B7] text-[#059669] hover:bg-[#D1FAE5] transition-colors flex items-center justify-center gap-2">
              <Play size={12} fill="currentColor" /> Lancer la démo BEGEAF
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mt-5 flex-wrap">
            {FEATURES.map((f, i) => (<div key={i} className="flex items-center gap-1.5 text-[#94A3B8]">{f.icon}<span className="text-[11px]">{f.label}</span></div>))}
          </motion.div>

          <motion.p variants={fadeUp} className="text-center text-[11px] text-[#94A3B8] mt-5">
            Vous êtes administrateur ? <Link href="/" className="text-[#2563EB] hover:text-[#1D4ED8] transition-colors">Créer une formation →</Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}
