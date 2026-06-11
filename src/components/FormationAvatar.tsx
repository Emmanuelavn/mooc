import { cn } from '@/lib/utils'
import { ACCENT_COLORS, AccentColor } from '@/lib/types'

interface Props {
  titre: string
  couleur?: AccentColor
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZES = {
  sm: 'w-8 h-8 text-[11px]',
  md: 'w-10 h-10 text-[13px]',
  lg: 'w-12 h-12 text-[15px]',
}

export default function FormationAvatar({ titre, couleur = 'blue', size = 'md', className }: Props) {
  const accent = ACCENT_COLORS.find(c => c.id === couleur)
  const initials = titre
    ? titre.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('')
    : 'F'

  return (
    <div
      className={cn('rounded-xl flex items-center justify-center font-bold shrink-0', SIZES[size], className)}
      style={{ background: `${accent?.hex}18`, color: accent?.hex, border: `1px solid ${accent?.hex}28` }}
    >
      {initials}
    </div>
  )
}
