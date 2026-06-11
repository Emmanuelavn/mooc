// LZ-String compression wrapper for formation codes
import LZString from 'lz-string'
import { FormationPayload } from './types'

export function encodeFormation(payload: FormationPayload): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(payload))
}

export function decodeFormation(raw: string): FormationPayload | null {
  if (!raw) return null
  // New format: LZ-String
  try {
    const json = LZString.decompressFromEncodedURIComponent(raw)
    if (json) {
      const d = JSON.parse(json) as FormationPayload
      if (d.formation && d.slides) return d
    }
  } catch {}
  // Legacy format: base64
  try {
    const json = decodeURIComponent(escape(atob(raw)))
    const d = JSON.parse(json) as FormationPayload
    if (d.formation && d.slides) return d
  } catch {}
  return null
}

export function buildShareUrl(code: string): string {
  if (typeof window === 'undefined') return ''
  return `${window.location.origin}/learn#${code}`
}
