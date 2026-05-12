import type { Ores } from '@/logic/types'

/** Source `4611` module `mS` — ore per war reward bucket for `warOrePerMonthSingle`. */
export const WAR_TOWN_HALL: Record<number, Ores> = {
  8: { shiny: 380, glowy: 15, starry: 0 },
  9: { shiny: 410, glowy: 18, starry: 0 },
  10: { shiny: 460, glowy: 21, starry: 3 },
  11: { shiny: 560, glowy: 24, starry: 3 },
  12: { shiny: 610, glowy: 27, starry: 4 },
  13: { shiny: 710, glowy: 30, starry: 4 },
  14: { shiny: 810, glowy: 33, starry: 5 },
  15: { shiny: 960, glowy: 36, starry: 5 },
  16: { shiny: 1110, glowy: 39, starry: 6 },
  17: { shiny: 1260, glowy: 39, starry: 6 },
}

export const WAR_TH_RANGE = { min: 8, max: 17 } as const
