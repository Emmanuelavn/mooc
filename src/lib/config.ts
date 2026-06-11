// ── Platform Config ──────────────────────────────────────────────
// Change name/tagline here — propagé partout automatiquement

export const PLATFORM = {
  name: 'CASE LMS',
  shortName: 'CASE',
  tagline: 'Plateforme de formation interactive',
  description: 'Créez et partagez vos formations e-learning sans serveur',
  icon: '🎓',            // emoji affiché dans les headers
  adminLabel: 'Administration',
  learnerLabel: 'Espace apprenant',
} as const

export type PlatformConfig = typeof PLATFORM
