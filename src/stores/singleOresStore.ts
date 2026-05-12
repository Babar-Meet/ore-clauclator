import { create } from 'zustand'
import type { Ores, Rarity } from '@/logic/types'
import { emptyOres } from '@/logic/types'
import { segmentCostInclusiveLevels } from '@/logic/formulas'

interface SingleOresState {
  ores: Ores
  calculateOres: (rarity: Rarity, minLevel: number, maxLevel: number) => void
}

export const useSingleOresStore = create<SingleOresState>((set) => ({
  ores: emptyOres(),
  calculateOres: (rarity, minLevel, maxLevel) => {
    set({ ores: segmentCostInclusiveLevels(rarity, minLevel, maxLevel) })
  },
}))
