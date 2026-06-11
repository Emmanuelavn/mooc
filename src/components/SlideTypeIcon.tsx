import {
  Monitor, ChevronDown, Repeat2, HelpCircle, GitBranch,
  ListChecks, FileText, ClipboardList, LucideIcon
} from 'lucide-react'

const MAP: Record<string, LucideIcon> = {
  Monitor, ChevronDown, Repeat2, HelpCircle, GitBranch,
  ListChecks, FileText, ClipboardList,
}

interface Props {
  icon: string
  size?: number
  className?: string
}

export default function SlideTypeIcon({ icon, size = 14, className }: Props) {
  const Icon = MAP[icon] ?? Monitor
  return <Icon size={size} className={className} />
}
