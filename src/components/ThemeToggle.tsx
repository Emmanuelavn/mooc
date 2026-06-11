'use client'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useThemeContext } from './ThemeProvider'
import { cn } from '@/lib/utils'

interface Props { className?: string; showLabel?: boolean }

export default function ThemeToggle({ className, showLabel = false }: Props) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useThemeContext()
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <button onClick={toggleTheme}
        className="relative w-8 h-8 flex items-center justify-center rounded-md text-[#94A3B8] hover:text-white hover:bg-[#1E293B] transition-colors"
        aria-label="Changer de thème">
        {resolvedTheme === 'light' ? <Sun size={15} /> : <Moon size={15} />}
      </button>
      {showLabel && (
        <div className="flex items-center gap-0.5 bg-[#1E293B] rounded p-0.5">
          {[
            { value: 'light' as const, icon: Sun, label: 'Clair' },
            { value: 'system' as const, icon: Monitor, label: 'Système' },
            { value: 'dark' as const, icon: Moon, label: 'Sombre' },
          ].map(({ value, icon: Icon, label }) => (
            <button key={value} onClick={() => setTheme(value)}
              className={cn('flex items-center gap-1.5 h-7 px-2 rounded text-[11px] font-medium transition-colors', theme === value ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#94A3B8] hover:text-white')}>
              <Icon size={12} /><span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
