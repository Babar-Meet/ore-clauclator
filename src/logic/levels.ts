import type { Rarity } from './types'
import { COMMON_COSTS, EPIC_COSTS } from '@/data/oreCosts'

/** Maximum in-game equipment level (what the reference site labels 1–18 / 1–27). */
export const MAX_GAME_LEVEL: Record<Rarity, number> = {
  common: 18,
  epic: 27,
}

export function costTableLength(rarity: Rarity): number {
  return rarity === 'common' ? COMMON_COSTS.length : EPIC_COSTS.length
}

/**
 * Map 1-based game level to `slice(0, end)` end index (original store `834` / `8787`).
 * Level 1 → end 1 (row 0 only, no ore spent beyond baseline).
 * Max level 18 common → end 19; max 27 epic → end 28.
 */
export function gameLevelToSliceEnd(rarity: Rarity, gameLevel: number): number {
  const maxG = MAX_GAME_LEVEL[rarity]
  const len = costTableLength(rarity)
  const L = Math.floor(gameLevel)
  if (L <= 1) return 1
  if (L >= maxG) return len
  return L
}
