import type { LoadedEquipmentRow } from '@/stores/equipmentStore'

const TAG_RE = /^[PYLQGRJCUV0289]+$/

export type EquipmentLoadErrorCode =
  | 'invalid_tag'
  | 'not_found'
  | 'backend_missing'
  | 'bad_response'
  | 'server_error'

export class EquipmentLoadError extends Error {
  code: EquipmentLoadErrorCode

  constructor(code: EquipmentLoadErrorCode, message: string) {
    super(message)
    this.code = code
  }
}

function normalizeTag(raw: string): string {
  const trimmed = raw.trim().toUpperCase()
  const stripped = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed
  const normalized = stripped.replace(/O/g, '0')
  if (!normalized || !TAG_RE.test(normalized)) {
    throw new EquipmentLoadError('invalid_tag', 'Tag format is invalid.')
  }
  return `#${normalized}`
}

function readJsonSafe(text: string): unknown {
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

function isRow(value: unknown): value is LoadedEquipmentRow {
  if (!value || typeof value !== 'object') return false
  const row = value as LoadedEquipmentRow
  return typeof row.name === 'string' && Number.isFinite(row.level)
}

/**
 * Optional JSON API: set `VITE_EQUIPMENT_API` to a base URL that accepts `GET ?tag=...`
 * and returns `[{ name, level, maxLevel }, ...]`.
 */
export async function loadEquipmentFromTag(tagRaw: string): Promise<LoadedEquipmentRow[]> {
  const tag = normalizeTag(tagRaw)
  const base =
    (import.meta.env.VITE_EQUIPMENT_API as string | undefined) ||
    (import.meta.env.PROD ? '/api/equipment' : undefined)

  if (!base) {
    await new Promise((r) => setTimeout(r, 200))
    throw new EquipmentLoadError('backend_missing', 'Account loading is not configured yet.')
  }

  let res: Response
  try {
    res = await fetch(`${base.replace(/\/$/, '')}?tag=${encodeURIComponent(tag)}`)
  } catch {
    throw new EquipmentLoadError('server_error', 'Unable to reach the account server.')
  }
  const text = await res.text()
  const payload = readJsonSafe(text)

  if (!res.ok) {
    const err = payload as { error?: string; message?: string } | null
    if (res.status === 404 || err?.error === 'not_found') {
      throw new EquipmentLoadError('not_found', 'Account not found.')
    }
    if (res.status === 400 || err?.error === 'invalid_tag') {
      throw new EquipmentLoadError('invalid_tag', 'Tag format is invalid.')
    }
    throw new EquipmentLoadError('server_error', err?.message || 'Unable to load account data.')
  }

  if (!Array.isArray(payload)) {
    throw new EquipmentLoadError('bad_response', 'Unexpected response from the server.')
  }

  return payload.filter(isRow)
}
