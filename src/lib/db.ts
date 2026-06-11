import { AppDB, Formation } from './types'

const DB_KEY = 'dataguard-lms-db'
const DB_VERSION = 1

function defaultDB(): AppDB {
  return { formations: [], version: DB_VERSION }
}

export function loadDB(): AppDB {
  if (typeof window === 'undefined') return defaultDB()
  try {
    const raw = localStorage.getItem(DB_KEY)
    if (!raw) return defaultDB()
    const parsed = JSON.parse(raw) as AppDB
    return parsed
  } catch {
    return defaultDB()
  }
}

export function saveDB(db: AppDB): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db))
  } catch {
    // localStorage full or unavailable
  }
}

export function getFormations(): Formation[] {
  return loadDB().formations
}

export function getFormation(id: string): Formation | undefined {
  return loadDB().formations.find((f) => f.id === id)
}

export function upsertFormation(formation: Formation): void {
  const db = loadDB()
  const idx = db.formations.findIndex((f) => f.id === formation.id)
  if (idx >= 0) {
    db.formations[idx] = formation
  } else {
    db.formations.unshift(formation)
  }
  saveDB(db)
}

export function deleteFormation(id: string): void {
  const db = loadDB()
  db.formations = db.formations.filter((f) => f.id !== id)
  saveDB(db)
}

// Progress tracking
export function progKey(formationId: string): string {
  return `lms-prog-${formationId}`
}

export interface ProgressState {
  cur: number
  score: number
  code: string
}

export function saveProgress(formationId: string, state: ProgressState): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(progKey(formationId), JSON.stringify(state))
  } catch {}
}

export function loadProgress(formationId: string): ProgressState | null {
  if (typeof window === 'undefined') return null
  try {
    const v = localStorage.getItem(progKey(formationId))
    return v ? JSON.parse(v) : null
  } catch {
    return null
  }
}

export function clearProgress(formationId: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(progKey(formationId))
  } catch {}
}

// Preview
export function setPreview(code: string): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem('lms-preview', code)
  } catch {}
}

export function getPreview(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const v = localStorage.getItem('lms-preview')
    if (v) localStorage.removeItem('lms-preview')
    return v
  } catch {
    return null
  }
}
