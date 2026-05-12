/**
 * Pure ore math — parity with ores.sundell.dev bundles (`8787`, `6752`, `1025`, `834`).
 * @see docs/FORMULAS.md
 */

import { emptyOres, type LevelCostRow, type Ores, type OreT, type Rarity } from './types'

import { COMMON_COSTS, EPIC_COSTS } from '@/data/oreCosts'
import { MAX_GAME_LEVEL, gameLevelToSliceEnd } from '@/logic/levels'

const COST_TABLE: Record<Rarity, LevelCostRow[]> = {
  common: COMMON_COSTS,
  epic: EPIC_COSTS,
}

export function sumSlice(costs: LevelCostRow[], start: number, end: number): Ores {
  const rows = costs.slice(start, end)
  return rows.reduce<Ores>(
    (acc, row) => ({
      shiny: acc.shiny + row.shiny,
      glowy: acc.glowy + row.glowy,
      starry: acc.starry + row.starry,
    }),
    { ...emptyOres() },
  )
}

/**
 * Ore spent to be **at** 1-based game level `gameLevel` (1…18 common / 1…27 epic).
 * Matches `slice(0, end)` from the reference with correct max-tier row included.
 */
export function spentToReachGameLevel(rarity: Rarity, gameLevel: number): Ores {
  const costs = COST_TABLE[rarity]
  const end = gameLevelToSliceEnd(rarity, gameLevel)
  return sumSlice(costs, 0, end)
}

/** Alias for older naming — uses 1-based game level. */
export function spentToReachLevel(rarity: Rarity, gameLevel: number): Ores {
  return spentToReachGameLevel(rarity, gameLevel)
}

/**
 * Ore to upgrade from 1-based `minLevel` up to **and including** `maxLevel`
 * (same convention as the reference single calculator but with inclusive max
 * so 1→18 includes the final upgrade row).
 */
export function segmentCostInclusiveLevels(
  rarity: Rarity,
  minLevel: number,
  maxLevel: number,
): Ores {
  const costs = COST_TABLE[rarity]
  const maxG = MAX_GAME_LEVEL[rarity]
  const lo = Math.min(minLevel, maxLevel)
  const hi = Math.max(minLevel, maxLevel)
  if (lo >= hi) return { ...emptyOres() }
  const len = costs.length
  const end = hi >= maxG ? len : hi + 1
  return sumSlice(costs, lo, end)
}

export function addOres(a: Ores, b: Ores): Ores {
  return {
    shiny: a.shiny + b.shiny,
    glowy: a.glowy + b.glowy,
    starry: a.starry + b.starry,
  }
}

export function subOres(a: Ores, b: Ores): Ores {
  return {
    shiny: a.shiny - b.shiny,
    glowy: a.glowy - b.glowy,
    starry: a.starry - b.starry,
  }
}

/** Third argument is `4.33 * weeklyWarAttacks` (matches source `nR`). */
export function warOreScaled(orePerWin: number, winRatio: number, rScaled: number): number {
  const wins = Math.floor(rScaled * winRatio)
  return Math.floor(orePerWin * wins + 0.5 * orePerWin * (rScaled - wins))
}

export function monthlyTotal(params: {
  dailyOres: Ores
  monthlyWarOres: Ores
  monthlyTraderOresGem: Ores
  monthlyTraderOresMedal: Ores
}): Ores {
  return {
    shiny:
      30 * params.dailyOres.shiny +
      params.monthlyWarOres.shiny +
      params.monthlyTraderOresGem.shiny +
      params.monthlyTraderOresMedal.shiny,
    glowy:
      30 * params.dailyOres.glowy +
      params.monthlyWarOres.glowy +
      params.monthlyTraderOresGem.glowy +
      params.monthlyTraderOresMedal.glowy,
    starry:
      30 * params.dailyOres.starry +
      params.monthlyWarOres.starry +
      params.monthlyTraderOresGem.starry +
      params.monthlyTraderOresMedal.starry,
  }
}

/** Days to cover `needed` ores at `monthly` income for one ore type. */
export function daysToFinishForType(needed: number, monthly: number): number {
  if (monthly <= 0) return Number.POSITIVE_INFINITY
  return Math.floor(needed / (monthly / 30))
}

export function capitalizeOre(type: OreT): string {
  return type.charAt(0).toUpperCase() + type.slice(1)
}
