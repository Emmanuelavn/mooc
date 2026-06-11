export type SlideType =
  | 'hero'
  | 'accordion'
  | 'flipcard'
  | 'quiz'
  | 'scenario'
  | 'bullets'
  | 'recap'
  | 'exam'

export type AccentColor = 'green' | 'blue' | 'purple' | 'amber' | 'red'

export interface Guide {
  emoji: string
  nom: string
  role: string
}

export interface AccordionItem {
  em: string
  titre: string
  contenu: string
}

export interface FlipcardItem {
  em: string
  recto: string
  verso: string
}

export interface BulletItem {
  em: string
  texte: string
}

export interface Reponse {
  texte: string
  correct: boolean
  feedback?: string
}

export interface ExamQuestion {
  q: string
  d?: string
  reponses: Reponse[]
}

export interface Slide {
  id: string
  type: SlideType
  titre: string
  accent?: AccentColor
  guideBub?: string
  introTxt?: string
  // Hero
  heroHighlight?: string
  heroDesc?: string
  // Accordion / Flipcard / Bullets / Recap
  items?: AccordionItem[] | FlipcardItem[] | BulletItem[]
  // Quiz / Scenario
  question?: string
  reponses?: Reponse[]
  points?: number
  // Exam
  questions?: ExamQuestion[]
  dureeMin?: number
}

export interface Formation {
  id: string
  titre: string
  sousTitre?: string
  guide: Guide
  seuil: number
  badges: string[]
  couleur: AccentColor
  emoji: string
  slides: Slide[]
  publie?: boolean
  createdAt: number
  updatedAt: number
}

export interface AppDB {
  formations: Formation[]
  version: number
}

export interface FormationPayload {
  formation: {
    id: string
    titre: string
    sousTitre?: string
    guide: Guide
    badges: string[]
    couleur: AccentColor
    seuil: number
  }
  slides: Slide[]
}

export const SLIDE_TYPES: { id: SlideType; icon: string; name: string; desc: string }[] = [
  { id: 'hero',      icon: 'Monitor',       name: 'Hero',        desc: 'Slide d\'accueil de la formation' },
  { id: 'accordion', icon: 'ChevronDown',   name: 'Accordion',   desc: 'Sections dépliables à explorer' },
  { id: 'flipcard',  icon: 'Repeat2',       name: 'Flipcard',    desc: 'Cartes à retourner' },
  { id: 'quiz',      icon: 'HelpCircle',    name: 'Quiz',        desc: 'Question à choix unique avec score' },
  { id: 'scenario',  icon: 'GitBranch',     name: 'Scénario',    desc: 'Mise en situation interactive' },
  { id: 'bullets',   icon: 'ListChecks',    name: 'Points clés', desc: 'Liste animée de points importants' },
  { id: 'recap',     icon: 'FileText',      name: 'Récap',       desc: 'Résumé des notions vues' },
  { id: 'exam',      icon: 'ClipboardList', name: 'Examen',      desc: 'Évaluation finale avec timer' },
]

export const ACCENT_COLORS: { id: AccentColor; hex: string; label: string }[] = [
  { id: 'green', hex: '#00D97E', label: 'Vert' },
  { id: 'blue', hex: '#4A90FF', label: 'Bleu' },
  { id: 'purple', hex: '#A78BFA', label: 'Violet' },
  { id: 'amber', hex: '#F59E0B', label: 'Ambre' },
  { id: 'red', hex: '#EF4444', label: 'Rouge' },
]
