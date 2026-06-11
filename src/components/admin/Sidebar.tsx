'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, BookOpen, Rocket, HelpCircle, X, Users, BarChart3, MessageSquare, Settings, GraduationCap } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'
import { getFormationStats, cn } from '@/lib/utils'
import { PLATFORM } from '@/lib/config'
import ThemeToggle from '@/components/ThemeToggle'

type Panel = 'dashboard' | 'formations' | 'editor' | 'publier' | 'analytics' | 'aide'

interface NavItem { id: string; icon: React.ElementType; label: string; panel?: Panel; soon?: boolean }

const NAV_MAIN: NavItem[] = [
  { id: 'dashboard',  icon: LayoutDashboard, label: 'Dashboard', panel: 'dashboard' },
  { id: 'formations', icon: BookOpen,        label: 'Cours',     panel: 'formations' },
  { id: 'publier',    icon: Rocket,          label: 'Publier',   panel: 'publier' },
]
const NAV_TOOLS: NavItem[] = [
  { id: 'students',  icon: Users,         label: 'Étudiants', soon: true },
  { id: 'analytics', icon: BarChart3,     label: 'Analytics', panel: 'analytics' },
  { id: 'messages',  icon: MessageSquare, label: 'Messages',  soon: true },
]
const NAV_BOTTOM: NavItem[] = [
  { id: 'aide',     icon: HelpCircle, label: 'Aide',       panel: 'aide' },
  { id: 'settings', icon: Settings,   label: 'Paramètres', soon: true },
]

interface Props { mobileOpen: boolean; onClose: () => void }

export default function Sidebar({ mobileOpen, onClose }: Props) {
  const { formations, activePanel, setPanel } = useAdminStore()
  const stats = getFormationStats(formations)

  function nav(item: NavItem) { if (item.soon) return; if (item.panel) { setPanel(item.panel); onClose() } }

  const sidebarEl = (
    <div className="h-full flex flex-col bg-[#0F172A]">
      {/* Logo */}
      <div className="flex items-center justify-between h-14 px-4 border-b border-[#1E293B] shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#3B82F6] rounded-md flex items-center justify-center">
            <GraduationCap size={14} className="text-white" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-semibold text-[14px] text-white">{PLATFORM.shortName}</span>
            <span className="text-[10px] text-[#64748B] font-medium uppercase tracking-wider">LMS</span>
          </div>
        </div>
        <button onClick={onClose} aria-label="Fermer le menu"
          className="lg:hidden w-7 h-7 flex items-center justify-center rounded-md text-[#64748B] hover:text-white hover:bg-[#1E293B] transition-colors">
          <X size={15} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-4">
        <NavGroup label="Principal">
          {NAV_MAIN.map(item => (
            <NavItem key={item.id} item={item} active={activePanel === item.id} onClick={() => nav(item)} />
          ))}
        </NavGroup>
        <NavGroup label="Outils">
          {NAV_TOOLS.map(item => (
            <NavItem key={item.id} item={item} active={false} onClick={() => nav(item)} />
          ))}
        </NavGroup>
      </nav>

      {/* Stats + Theme */}
      <div className="shrink-0 px-2 pb-2 space-y-2">
        <div className="flex gap-1.5">
          <div className="flex-1 rounded-md bg-[#1E293B] px-2.5 py-2">
            <div className="text-[16px] font-semibold text-white leading-none">{stats.total}</div>
            <div className="text-[10px] text-[#64748B] mt-1">Cours</div>
          </div>
          <div className="flex-1 rounded-md bg-[#1E293B] px-2.5 py-2">
            <div className="text-[16px] font-semibold text-[#3B82F6] leading-none">{stats.published}</div>
            <div className="text-[10px] text-[#64748B] mt-1">Publiés</div>
          </div>
        </div>
        <div className="flex items-center justify-between px-2 py-1">
          <span className="text-[10px] font-medium text-[#64748B] uppercase tracking-wider">Thème</span>
          <ThemeToggle />
        </div>
      </div>

      {/* Bottom nav */}
      <div className="px-2 pb-3 pt-1 border-t border-[#1E293B] space-y-0.5">
        {NAV_BOTTOM.map(item => (
          <NavItem key={item.id} item={item} active={activePanel === item.id} onClick={() => nav(item)} />
        ))}
      </div>
    </div>
  )

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={onClose} />
        )}
      </AnimatePresence>
      <aside className={cn(
        'fixed lg:static inset-y-0 left-0 z-50 w-[220px] transition-transform duration-200',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {sidebarEl}
      </aside>
    </>
  )
}

function NavGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] font-medium text-[#64748B] uppercase tracking-wider px-2 mb-1.5">{label}</p>
      <div className="space-y-0.5">{children}</div>
    </div>
  )
}

function NavItem({ item, active, onClick }: { item: NavItem; active: boolean; onClick: () => void }) {
  const Icon = item.icon
  return (
    <button onClick={onClick} aria-current={active ? 'page' : undefined} disabled={item.soon}
      className={cn(
        'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors duration-150',
        active ? 'bg-[#1E293B] text-white' : item.soon ? 'text-[#334155] cursor-default' : 'text-[#94A3B8] hover:bg-[#1E293B] hover:text-white'
      )}>
      <Icon size={16} className="shrink-0" />
      <span className="flex-1 text-[13px]">{item.label}</span>
      {item.soon && <span className="text-[9px] font-medium text-[#475569] bg-[#1E293B] px-1.5 py-0.5 rounded uppercase tracking-wider">Soon</span>}
    </button>
  )
}
