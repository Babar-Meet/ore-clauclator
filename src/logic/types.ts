export type OreT = 'shiny' | 'glowy' | 'starry'

export type Ores = Record<OreT, number>

export function emptyOres(): Ores {
  return { shiny: 0, glowy: 0, starry: 0 }
}

export type Rarity = 'common' | 'epic'

export interface LevelCostRow {
  shiny: number
  glowy: number
  starry: number
}
