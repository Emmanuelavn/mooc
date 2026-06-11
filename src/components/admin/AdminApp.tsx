'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAdminStore } from '@/store/adminStore'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import CreateFormationModal from './CreateFormationModal'
import DashboardPanel from './panels/DashboardPanel'
import FormationsPanel from './panels/FormationsPanel'
import EditorPanel from './panels/EditorPanel'
import PublishPanel from './panels/PublishPanel'
import AnalyticsPanel from './panels/AnalyticsPanel'
import HelpPanel from './panels/HelpPanel'

const anim = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.15 } },
  exit: { opacity: 0, y: -2, transition: { duration: 0.1 } },
}

export default function AdminApp() {
  const { loadFormations, activePanel } = useAdminStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isEditor = activePanel === 'editor'

  useEffect(() => { loadFormations() }, [])
  useEffect(() => { if (isEditor) setSidebarOpen(false) }, [isEditor])

  return (
    <div className="h-screen overflow-hidden flex bg-[#F8FAFC]">
      {!isEditor && (
        <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {!isEditor && (
          <Topbar onMobileMenuToggle={() => setSidebarOpen(v => !v)} />
        )}
        <CreateFormationModal />
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {activePanel === 'dashboard' && <PanelWrapper key="dashboard"><DashboardPanel /></PanelWrapper>}
            {activePanel === 'formations' && <PanelWrapper key="formations"><FormationsPanel /></PanelWrapper>}
            {activePanel === 'editor' && <PanelWrapper key="editor"><EditorPanel /></PanelWrapper>}
            {activePanel === 'publier' && <PanelWrapper key="publier"><PublishPanel /></PanelWrapper>}
            {activePanel === 'analytics' && <PanelWrapper key="analytics"><AnalyticsPanel /></PanelWrapper>}
            {activePanel === 'aide' && <PanelWrapper key="aide"><HelpPanel /></PanelWrapper>}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

function PanelWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div className="absolute inset-0 overflow-auto" {...anim}>
      {children}
    </motion.div>
  )
}
