'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, Plus, Search, Bell, Command, ExternalLink } from 'lucide-react'
import { useAdminStore } from '@/store/adminStore'
import { cn } from '@/lib/utils'

interface Props { onMobileMenuToggle: () => void }

export default function Topbar({ onMobileMenuToggle }: Props) {
  const { openCreateModal, formations } = useAdminStore()
  const [searchFocused, setSearchFocused] = useState(false)
  const publishedCount = formations.filter(f => f.publie).length

  return (
    <header className="h-14 flex items-center gap-3 px-5 bg-white border-b border-[#E2E8F0] shrink-0 z-30">
      <button onClick={onMobileMenuToggle} aria-label="Ouvrir le menu"
        className="lg:hidden w-8 h-8 flex items-center justify-center rounded-md text-[#475569] hover:bg-[#F1F5F9] transition-colors shrink-0">
        <Menu size={18} />
      </button>

      <div className={cn(
        'hidden sm:flex flex-1 max-w-sm items-center gap-2 h-8 px-3 rounded-md border transition-colors duration-150',
        searchFocused ? 'bg-white border-[#1E40AF] ring-1 ring-[#1E40AF]/20' : 'bg-[#F1F5F9] border-[#E2E8F0] hover:border-[#CBD5E1]'
      )}>
        <Search size={14} className="text-[#94A3B8] shrink-0" />
        <input type="text" placeholder="Rechercher un cours…" onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
          className="flex-1 bg-transparent text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none min-w-0" />
        <div className="flex items-center gap-0.5 shrink-0">
          <kbd className="flex items-center justify-center w-5 h-5 rounded text-[9px] font-medium text-[#94A3B8] bg-white border border-[#E2E8F0]"><Command size={9} /></kbd>
          <kbd className="flex items-center justify-center w-5 h-5 rounded text-[9px] font-medium text-[#94A3B8] bg-white border border-[#E2E8F0]">K</kbd>
        </div>
      </div>

      <div className="flex-1 hidden sm:block" />

      <div className="flex items-center gap-1.5">
        <Link href="/learn" target="_blank" rel="noreferrer"
          className="hidden md:flex items-center gap-1.5 h-8 px-3 rounded-md text-[12px] font-medium text-[#475569] border border-[#E2E8F0] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors">
          <ExternalLink size={12} /> Aperçu apprenant
        </Link>
        <button aria-label="Notifications" className="relative w-8 h-8 flex items-center justify-center rounded-md text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors">
          <Bell size={16} />
          {publishedCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#1E40AF] rounded-full ring-2 ring-white" />}
        </button>
        <div className="w-8 h-8 rounded-md bg-[#1E40AF] flex items-center justify-center text-white text-[11px] font-bold shrink-0">A</div>
        <button onClick={openCreateModal}
          className="flex items-center gap-1.5 h-8 px-3.5 rounded-md text-[12px] font-medium bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors shrink-0">
          <Plus size={14} strokeWidth={2.5} />
          <span className="hidden sm:inline">Créer un cours</span>
          <span className="sm:hidden">Nouveau</span>
        </button>
      </div>
    </header>
  )
}
