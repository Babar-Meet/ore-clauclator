/** Source `4611` `xR` — raid medal trader. */
export const TRADER_MEDAL = {
  shiny: { values: [0, 500, 1000] as const, cost: 350 },
  glowy: { values: [0, 50, 100] as const, cost: 300 },
  starry: { values: [0, 5, 10] as const, cost: 350 },
} as const

/** Source `4611` `b6` — gem trader. */
export const TRADER_GEM = {
  shiny: {
    values: [0, 300, 600, 900, 1200, 1500] as const,
    cost: 150,
  },
  glowy: { values: [0, 60, 120] as const, cost: 150 },
  starry: { values: [0, 15] as const, cost: 275 },
} as const

export type TraderOreKey = keyof typeof TRADER_MEDAL
