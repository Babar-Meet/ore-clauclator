import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Ores } from '@/logic/types'
import { emptyOres } from '@/logic/types'
import { monthlyTotal, warOreScaled } from '@/logic/formulas'
import { LEAGUES } from '@/data/leagues'
import { TRADER_GEM, TRADER_MEDAL } from '@/data/trader'
import type { TraderOreKey } from '@/data/trader'
import { WAR_TOWN_HALL } from '@/data/warTownHall'

type SliderIdx = Record<TraderOreKey, number>

interface GainState {
  ores: Ores
  dailyOres: Ores
  monthlyWarOres: Ores
  monthlyTraderOresGem: Ores
  monthlyTraderOresMedal: Ores
  league: number
  townHall: number
  attacks: number
  winRatio: number
  traderMedalValues: SliderIdx
  traderGemValues: SliderIdx
  calculateMonthlyOres: () => void
  setLeague: (idx: number) => void
  setTownHall: (th: number) => void
  setAttacks: (n: number) => void
  setWinRatio: (r: number) => void
  calculateWarOres: () => void
  setTraderOres: (mode: 'medal' | 'gem', ore: TraderOreKey, sliderIdx: number) => void
}

const ZERO3: Ores = emptyOres()

const defaultSliders: SliderIdx = { shiny: 0, glowy: 0, starry: 0 }

const initialMonthly = monthlyTotal({
  dailyOres: { ...LEAGUES[0].ores },
  monthlyWarOres: { ...ZERO3 },
  monthlyTraderOresGem: { ...ZERO3 },
  monthlyTraderOresMedal: { ...ZERO3 },
})

function medalMonthlyScalar(ore: TraderOreKey, idx: number): number {
  return 4.33 * TRADER_MEDAL[ore].values[idx]
}

function gemMonthlyScalar(ore: TraderOreKey, idx: number): number {
  return 4.33 * TRADER_GEM[ore].values[idx]
}

export const useGainStore = create<GainState>()(
  persist(
    (set, get) => ({
      ores: initialMonthly,
      dailyOres: { ...LEAGUES[0].ores },
      monthlyWarOres: { ...ZERO3 },
      monthlyTraderOresGem: { ...ZERO3 },
      monthlyTraderOresMedal: { ...ZERO3 },
      league: 0,
      townHall: 8,
      attacks: 0,
      winRatio: 0,
      traderMedalValues: { ...defaultSliders },
      traderGemValues: { ...defaultSliders },

      calculateMonthlyOres: () => {
        set({ ores: monthlyTotal(get()) })
      },

      setLeague: (idx) => {
        const { ores } = LEAGUES[idx]
        set({
          league: idx,
          dailyOres: { ...ores },
        })
        get().calculateMonthlyOres()
      },

      setTownHall: (th) => {
        set({ townHall: th })
        get().calculateWarOres()
      },

      setAttacks: (n) => {
        set({ attacks: n })
        get().calculateWarOres()
      },

      setWinRatio: (r) => {
        set({ winRatio: r })
        get().calculateWarOres()
      },

      calculateWarOres: () => {
        const { townHall, attacks, winRatio } = get()
        const base = WAR_TOWN_HALL[townHall]
        const rScaled = 4.33 * attacks
        set({
          monthlyWarOres: {
            shiny: warOreScaled(base.shiny, winRatio, rScaled),
            glowy: warOreScaled(base.glowy, winRatio, rScaled),
            starry: warOreScaled(base.starry, winRatio, rScaled),
          },
        })
        get().calculateMonthlyOres()
      },

      setTraderOres: (mode, ore, sliderIdx) => {
        if (mode === 'medal') {
          const v = medalMonthlyScalar(ore, sliderIdx)
          set((s) => ({
            traderMedalValues: { ...s.traderMedalValues, [ore]: sliderIdx },
            monthlyTraderOresMedal: { ...s.monthlyTraderOresMedal, [ore]: v },
          }))
        } else {
          const v = gemMonthlyScalar(ore, sliderIdx)
          set((s) => ({
            traderGemValues: { ...s.traderGemValues, [ore]: sliderIdx },
            monthlyTraderOresGem: { ...s.monthlyTraderOresGem, [ore]: v },
          }))
        }
        get().calculateMonthlyOres()
      },
    }),
    {
      name: 'gain-store',
      partialize: (s) => ({
        league: s.league,
        townHall: s.townHall,
        attacks: s.attacks,
        winRatio: s.winRatio,
        traderMedalValues: s.traderMedalValues,
        traderGemValues: s.traderGemValues,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return
        state.monthlyTraderOresMedal = { ...ZERO3 }
        state.monthlyTraderOresGem = { ...ZERO3 }
        state.dailyOres = { ...LEAGUES[state.league].ores }
        state.calculateWarOres()
        ;(['shiny', 'glowy', 'starry'] as TraderOreKey[]).forEach((k) => {
          const mi = state.traderMedalValues[k]
          state.monthlyTraderOresMedal[k] = medalMonthlyScalar(k, mi)
        })
        ;(['shiny', 'glowy', 'starry'] as TraderOreKey[]).forEach((k) => {
          const gi = state.traderGemValues[k]
          state.monthlyTraderOresGem[k] = gemMonthlyScalar(k, gi)
        })
        state.calculateMonthlyOres()
      },
    },
  ),
)
