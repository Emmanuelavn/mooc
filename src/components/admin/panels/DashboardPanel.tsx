'use client'
import { Plus, ArrowUpRight, BookOpen, Layers, TrendingUp, Users, Clock, CheckCircle2, AlertCircle, Rocket, ChevronRight, Pencil, BarChart3, Play } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'
import { Formation } from '@/lib/types'
import { getFormationStats, cn } from '@/lib/utils'
import { formatDistanceToNow } from '@/lib/dateUtils'
import FormationAvatar from '@/components/FormationAvatar'
import { PLATFORM } from '@/lib/config'
import { upsertFormation, setPreview } from '@/lib/db'
import { encodeFormation } from '@/lib/lzstring'
import { MOOC_BEGEAF } from '@/lib/seeds/moocBegeaf'
import { MOOC_DPO } from '@/lib/seeds/moocDpo'

const ACTIVITIES = [
  { id: 1, icon: <Users size={12} />, color: 'bg-[#E0F2FE] text-[#0EA5E9]', text: 'Nouvelle inscription à la plateforme', time: 'Il y a 4 min' },
  { id: 2, icon: <BookOpen size={12} />, color: 'bg-[#D1FAE5] text-[#059669]', text: 'Cours "Protection des données" complété', time: 'Il y a 12 min' },
  { id: 3, icon: <Rocket size={12} />, color: 'bg-[#DBEAFE] text-[#1E40AF]', text: 'Formation publiée et partagée', time: 'Il y a 28 min' },
  { id: 4, icon: <CheckCircle2 size={12}/>, color: 'bg-[#D1FAE5] text-[#059669]', text: 'Évaluation validée — score 91%', time: 'Il y a 1h' },
  { id: 5, icon: <Users size={12} />, color: 'bg-[#E0F2FE] text-[#0EA5E9]', text: '3 nouveaux apprenants ont rejoint', time: 'Il y a 2h' },
]

export default function DashboardPanel() {
  const { formations, openCreateModal, openPublish, setPanel, loadFormations } = useAdminStore()
  const { openEditor } = useAdminStore()
  const stats = getFormationStats(formations)
  const recent = [...formations].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 4)
  const unpublished = formations.filter(f => !f.publie && f.slides.length > 0)
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir'

  function launchFormation(f: Formation) {
    const code = encodeFormation({ formation: { id: f.id, titre: f.titre, sousTitre: f.sousTitre, guide: f.guide, badges: f.badges, couleur: f.couleur, seuil: f.seuil }, slides: f.slides })
    setPreview(code)
    const url = f.id === MOOC_BEGEAF.id ? '/cadre' : f.id === MOOC_DPO.id ? '/dpo' : '/learn'
    window.open(url, '_blank')
  }
  function handleLaunchBegeaf() {
    const existing = formations.find(f => f.id === MOOC_BEGEAF.id)
    if (!existing) { upsertFormation(MOOC_BEGEAF); loadFormations() }
    launchFormation(existing ?? MOOC_BEGEAF)
  }
  function handleLaunchDpo() {
    const existing = formations.find(f => f.id === MOOC_DPO.id)
    if (!existing) { upsertFormation(MOOC_DPO); loadFormations() }
    launchFormation(existing ?? MOOC_DPO)
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">

      {/* Hero */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold text-[#0F172A] tracking-tight">{greeting} 👋</h1>
          <p className="text-[14px] text-[#475569] mt-1">
            {stats.total === 0 ? `Bienvenue sur ${PLATFORM.name} — créez votre première formation.` : `Vous avez ${stats.total} formation${stats.total > 1 ? 's' : ''}, dont ${stats.published} publiée${stats.published > 1 ? 's' : ''}.`}
          </p>
        </div>
        <div className="flex items-center gap-2 self-start">
          <button onClick={handleLaunchBegeaf} className="flex items-center gap-2 h-9 px-3.5 rounded-md text-[13px] font-medium bg-white border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
            <Play size={13} strokeWidth={2.5} className="text-[#1E40AF]" /> Lancer BEGEAF
          </button>
          <button onClick={handleLaunchDpo} className="flex items-center gap-2 h-9 px-3.5 rounded-md text-[13px] font-medium bg-white border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F1F5F9] transition-colors">
            <Play size={13} strokeWidth={2.5} className="text-[#7C3AED]" /> Lancer DPO
          </button>
          <button onClick={openCreateModal} className="hidden sm:flex items-center gap-2 h-9 px-3.5 rounded-md text-[13px] font-medium bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors">
            <Plus size={14} strokeWidth={2.5} /> Nouveau cours
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={<BookOpen size={15} />} color="bg-[#DBEAFE] text-[#1E40AF]" label="Formations" value={stats.total} sub={`${stats.published} publiée${stats.published !== 1 ? 's' : ''}`} trend={stats.published > 0} />
        <StatCard icon={<Layers size={15} />} color="bg-[#DBEAFE] text-[#1E40AF]" label="Slides créés" value={stats.totalSlides} sub="au total" />
        <StatCard icon={<Users size={15} />} color="bg-[#F1F5F9] text-[#94A3B8]" label="Apprenants" value="—" sub="Bientôt disponible" muted />
        <StatCard icon={<BarChart3 size={15} />} color="bg-[#F1F5F9] text-[#94A3B8]" label="Complétion" value="—" sub="Bientôt disponible" muted />
      </div>

      {/* Unpublished alert */}
      {unpublished.length > 0 && (
        <div className="flex items-start gap-3 bg-[#FEF3C7] border border-[#FCD34D] rounded-lg px-4 py-3">
          <div className="w-7 h-7 rounded-md bg-[#B45309]/10 flex items-center justify-center shrink-0">
            <AlertCircle size={14} className="text-[#B45309]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-[#92400E]">{unpublished.length} formation{unpublished.length > 1 ? 's' : ''} prête{unpublished.length > 1 ? 's' : ''} à publier</p>
            <p className="text-[12px] text-[#B45309] mt-0.5">{unpublished.map(f => f.titre || 'Sans titre').join(', ')}</p>
          </div>
          <button onClick={() => setPanel('publier')} className="shrink-0 flex items-center gap-1 text-[12px] font-medium text-[#92400E] hover:underline">Publier <ChevronRight size={12} /></button>
        </div>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-semibold text-[#0F172A]">Formations récentes</h2>
            <button onClick={() => setPanel('formations')} className="flex items-center gap-1 text-[12px] text-[#1E40AF] hover:text-[#1E3A8A] font-medium transition-colors">Tout voir <ArrowUpRight size={12} /></button>
          </div>
          {recent.length === 0 ? (
            <EmptyFormations onCreate={openCreateModal} onLaunchBegeaf={handleLaunchBegeaf} onLaunchDpo={handleLaunchDpo} />
          ) : (
            <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden">
              {recent.map((f, i) => (
                <FormationRow key={f.id} formation={f} last={i === recent.length - 1} onEdit={() => openEditor(f.id)} onPublish={() => openPublish(f.id)} onLaunch={() => launchFormation(f)} />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] font-semibold text-[#0F172A]">Activité récente</h2>
            <span className="text-[10px] font-medium text-[#94A3B8] bg-[#F1F5F9] px-1.5 py-0.5 rounded">Démo</span>
          </div>
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-3.5 space-y-3.5">
            {ACTIVITIES.map((act, i) => (
              <div key={act.id} className="flex items-start gap-2.5">
                <div className="relative shrink-0">
                  <div className={cn('w-7 h-7 rounded-md flex items-center justify-center', act.color)}>{act.icon}</div>
                  {i < ACTIVITIES.length - 1 && <div className="absolute top-7 left-1/2 -translate-x-px w-px h-3 bg-[#E2E8F0]" />}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-[12px] text-[#0F172A] leading-snug">{act.text}</p>
                  <p className="text-[11px] text-[#94A3B8] mt-0.5 flex items-center gap-1"><Clock size={10} />{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {formations.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: <Plus size={16} />, color: 'text-[#1E40AF] bg-[#DBEAFE]', title: 'Créer un cours', desc: 'Commencez votre première formation', action: openCreateModal },
            { icon: <Rocket size={16} />, color: 'text-[#059669] bg-[#D1FAE5]', title: 'Publier', desc: 'Partagez avec vos apprenants', action: () => setPanel('publier') },
            { icon: <BookOpen size={16} />, color: 'text-[#B45309] bg-[#FEF3C7]', title: "Guide d'aide", desc: 'Comment utiliser la plateforme', action: () => setPanel('aide') },
          ].map((qa, i) => (
            <button key={i} onClick={qa.action} className="flex items-start gap-3 bg-white rounded-lg border border-[#E2E8F0] p-4 hover:bg-[#F8FAFC] transition-colors text-left">
              <div className={cn('w-9 h-9 rounded-md flex items-center justify-center shrink-0', qa.color)}>{qa.icon}</div>
              <div>
                <div className="text-[13px] font-medium text-[#0F172A]">{qa.title}</div>
                <div className="text-[12px] text-[#94A3B8] mt-0.5">{qa.desc}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function StatCard({ icon, color, label, value, sub, trend, muted }: { icon: React.ReactNode; color: string; label: string; value: number | string; sub?: string; trend?: boolean; muted?: boolean }) {
  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <div className={cn('w-8 h-8 rounded-md flex items-center justify-center', color)}>{icon}</div>
        {trend && <TrendingUp size={13} className="text-[#059669]" />}
      </div>
      <div>
        <div className={cn('text-[22px] font-semibold tracking-tight leading-none', muted ? 'text-[#CBD5E1]' : 'text-[#0F172A]')}>{value}</div>
        <div className="text-[11px] text-[#94A3B8] mt-1">{label}</div>
        {sub && <div className="text-[11px] text-[#94A3B8] mt-0.5">{sub}</div>}
      </div>
    </div>
  )
}

function FormationRow({ formation: f, last, onEdit, onPublish, onLaunch }: { formation: Formation; last: boolean; onEdit(): void; onPublish(): void; onLaunch(): void }) {
  return (
    <div className={cn('flex items-center gap-3 px-4 py-3 hover:bg-[#F8FAFC] transition-colors group', !last && 'border-b border-[#F1F5F9]')}>
      <FormationAvatar titre={f.titre} couleur={f.couleur} size="md" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-[#0F172A] truncate">{f.titre || <span className="text-[#94A3B8] italic">Sans titre</span>}</span>
          {f.publie ? <span className="shrink-0 text-[10px] font-medium text-[#059669] bg-[#D1FAE5] border border-[#6EE7B7] px-1.5 py-0.5 rounded">Publiée</span>
            : f.slides.length > 0 ? <span className="shrink-0 text-[10px] font-medium text-[#B45309] bg-[#FEF3C7] border border-[#FCD34D] px-1.5 py-0.5 rounded">Prête</span>
              : <span className="shrink-0 text-[10px] text-[#94A3B8] bg-[#F1F5F9] px-1.5 py-0.5 rounded">Brouillon</span>}
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[11px] text-[#94A3B8]">{f.slides?.length || 0} slides</span>
          <span className="text-[#CBD5E1]">·</span>
          <span className="text-[11px] text-[#94A3B8]">{formatDistanceToNow(f.updatedAt || f.createdAt)}</span>
        </div>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
        <button onClick={onLaunch} className="flex items-center gap-1 px-2 h-6 rounded text-[11px] font-medium text-[#059669] bg-[#D1FAE5] border border-[#6EE7B7] hover:bg-[#059669]/10 transition-colors"><Play size={10} /> Lancer</button>
        <button onClick={onEdit} className="flex items-center gap-1 px-2 h-6 rounded text-[11px] font-medium text-[#475569] border border-[#E2E8F0] bg-white hover:bg-[#F1F5F9] transition-colors"><Pencil size={10} /> Éditer</button>
        <button onClick={onPublish} className="flex items-center gap-1 px-2 h-6 rounded text-[11px] font-medium text-[#1E40AF] bg-[#DBEAFE] border border-[#93C5FD] hover:bg-[#1E40AF]/10 transition-colors"><Rocket size={10} /> {f.publie ? 'Republier' : 'Publier'}</button>
      </div>
    </div>
  )
}

function EmptyFormations({ onCreate, onLaunchBegeaf, onLaunchDpo }: { onCreate(): void; onLaunchBegeaf(): void; onLaunchDpo(): void }) {
  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] flex flex-col items-center justify-center py-14 gap-3 text-center px-6">
      <div className="w-12 h-12 rounded-lg bg-[#F1F5F9] flex items-center justify-center"><BookOpen size={20} className="text-[#94A3B8]" /></div>
      <div>
        <p className="text-[14px] font-medium text-[#0F172A]">Aucune formation</p>
        <p className="text-[12px] text-[#94A3B8] mt-1">Créez votre premier cours ou lancez un MOOC de démonstration.</p>
      </div>
      <div className="flex gap-2 mt-1">
        <button onClick={onLaunchBegeaf} className="flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium border border-[#E2E8F0] text-[#0F172A] bg-white hover:bg-[#F1F5F9] transition-colors"><Play size={12} /> Lancer BEGEAF</button>
        <button onClick={onCreate} className="flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors"><Plus size={12} /> Créer un cours</button>
      </div>
    </div>
  )
}
