import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Ores, Rarity } from '@/logic/types'
import { emptyOres } from '@/logic/types'
import {
  addOres,
  spentToReachLevel,
  subOres,
} from '@/logic/formulas'
import { ALL_EQUIPMENT, TOTAL_ORES_IF_ALL_MAX, maxLevelFor } from '@/data/equipment'

export interface LoadedEquipmentRow {
  name: string
  level: number
  maxLevel: number
}

const EQUIPMENT_LOOKUP = new Map(
  ALL_EQUIPMENT.map((item) => [item.name, { rarity: item.rarity, maxLevel: maxLevelFor(item.rarity) }]),
)

interface EquipmentState {
  levels: Record<string, number>
  equipmentOres: Record<string, Ores>
  remainingOres: Ores
  totalOres: Ores
  updateLevel: (name: string, level: number, cap: number, rarity: Rarity) => void
  updateEquipmentOres: (name: string, level: number, rarity: Rarity) => void
  calculateAllOres: () => void
  reset: () => void
  loadItems: (rows: LoadedEquipmentRow[]) => void
}

function sumSpent(equipmentOres: Record<string, Ores>): Ores {
  return Object.values(equipmentOres).reduce((acc, o) => addOres(acc, o), emptyOres())
}

export const useEquipmentStore = create<EquipmentState>()(
  persist(
    (set, get) => ({
      levels: {},
      equipmentOres: {},
      remainingOres: { ...TOTAL_ORES_IF_ALL_MAX },
      totalOres: { ...TOTAL_ORES_IF_ALL_MAX },

      updateLevel: (name, level, cap, rarity) => {
        const L = Math.max(1, Math.min(level, cap))
        set((s) => ({ levels: { ...s.levels, [name]: L } }))
        get().updateEquipmentOres(name, L, rarity)
      },

      updateEquipmentOres: (name, level, rarity) => {
        const spent = spentToReachLevel(rarity, level)
        set((s) => ({
          equipmentOres: { ...s.equipmentOres, [name]: spent },
        }))
        get().calculateAllOres()
      },

      calculateAllOres: () => {
        const { equipmentOres, totalOres } = get()
        const spent = sumSpent(equipmentOres)
        set({ remainingOres: subOres(totalOres, spent) })
      },

      reset: () =>
        set({
          levels: {},
          equipmentOres: {},
          remainingOres: { ...TOTAL_ORES_IF_ALL_MAX },
          totalOres: { ...TOTAL_ORES_IF_ALL_MAX },
        }),

      loadItems: (rows) => {
        get().reset()
        rows.forEach((row) => {
          const info = EQUIPMENT_LOOKUP.get(row.name)
          if (!info) return
          const level = Number(row.level)
          if (!Number.isFinite(level)) return
          const cap = Number.isFinite(row.maxLevel) && row.maxLevel > 0 ? row.maxLevel : info.maxLevel
          get().updateLevel(row.name, level, cap, info.rarity)
        })
      },
    }),
    {
      name: 'equipment-store',
      onRehydrateStorage: () => (state) => {
        if (!state) return
        const levels = { ...state.levels }
        let touched = false
        for (const item of ALL_EQUIPMENT) {
          const v = levels[item.name]
          if (v !== undefined && v < 1) {
            levels[item.name] = 1
            touched = true
          }
          if (v !== undefined && v > maxLevelFor(item.rarity)) {
            levels[item.name] = maxLevelFor(item.rarity)
            touched = true
          }
        }
        if (touched) {
          useEquipmentStore.setState({ levels })
          const s = useEquipmentStore.getState()
          ALL_EQUIPMENT.forEach((item) => {
            const lv = s.levels[item.name] ?? 1
            s.updateEquipmentOres(item.name, lv, item.rarity)
          })
        }
      },
    },
  ),
)

/** Ensure derived ores stay in sync after rehydration. */
export function syncEquipmentAfterHydrate() {
  const s = useEquipmentStore.getState()
  ALL_EQUIPMENT.forEach((item) => {
    const lv = s.levels[item.name] ?? 1
    s.updateEquipmentOres(item.name, lv, item.rarity)
  })
}
