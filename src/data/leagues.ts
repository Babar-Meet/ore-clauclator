import type { Ores } from '@/logic/types'

export interface LeagueRow {
  name: string
  ores: Ores
  image_name: string
}

/** Source `4611` module `uv` — league slider indices 0…34 (Unranked → Legend). */
export const LEAGUES: LeagueRow[] = [
  { name: 'Unranked', ores: { shiny: 0, glowy: 0, starry: 0 }, image_name: 'unranked' },
  { name: 'Skeleton 1', ores: { shiny: 300, glowy: 20, starry: 0 }, image_name: 'skeleton' },
  { name: 'Skeleton 2', ores: { shiny: 325, glowy: 21, starry: 0 }, image_name: 'skeleton' },
  { name: 'Skeleton 3', ores: { shiny: 350, glowy: 22, starry: 0 }, image_name: 'skeleton' },
  { name: 'Barbarian 4', ores: { shiny: 375, glowy: 23, starry: 0 }, image_name: 'barbarian' },
  { name: 'Barbarian 5', ores: { shiny: 400, glowy: 24, starry: 0 }, image_name: 'barbarian' },
  { name: 'Barbarian 6', ores: { shiny: 425, glowy: 25, starry: 0 }, image_name: 'barbarian' },
  { name: 'Archer 7', ores: { shiny: 450, glowy: 27, starry: 0 }, image_name: 'archer' },
  { name: 'Archer 8', ores: { shiny: 475, glowy: 27, starry: 1 }, image_name: 'archer' },
  { name: 'Archer 9', ores: { shiny: 500, glowy: 29, starry: 1 }, image_name: 'archer' },
  { name: 'Wizard 10', ores: { shiny: 525, glowy: 31, starry: 1 }, image_name: 'wizard' },
  { name: 'Wizard 11', ores: { shiny: 550, glowy: 33, starry: 1 }, image_name: 'wizard' },
  { name: 'Wizard 12', ores: { shiny: 575, glowy: 35, starry: 1 }, image_name: 'wizard' },
  { name: 'Valkyrie 13', ores: { shiny: 600, glowy: 37, starry: 1 }, image_name: 'valkyrie' },
  { name: 'Valkyrie 14', ores: { shiny: 625, glowy: 39, starry: 1 }, image_name: 'valkyrie' },
  { name: 'Valkyrie 15', ores: { shiny: 650, glowy: 41, starry: 1 }, image_name: 'valkyrie' },
  { name: 'Witch 16', ores: { shiny: 675, glowy: 43, starry: 1 }, image_name: 'witch' },
  { name: 'Witch 17', ores: { shiny: 725, glowy: 45, starry: 1 }, image_name: 'witch' },
  { name: 'Witch 18', ores: { shiny: 775, glowy: 47, starry: 1 }, image_name: 'witch' },
  { name: 'Golem 19', ores: { shiny: 825, glowy: 49, starry: 1 }, image_name: 'golem' },
  { name: 'Golem 20', ores: { shiny: 875, glowy: 51, starry: 1 }, image_name: 'golem' },
  { name: 'Golem 21', ores: { shiny: 900, glowy: 53, starry: 1 }, image_name: 'golem' },
  { name: 'Pekka 22', ores: { shiny: 925, glowy: 54, starry: 1 }, image_name: 'pekka' },
  { name: 'Pekka 23', ores: { shiny: 950, glowy: 55, starry: 1 }, image_name: 'pekka' },
  { name: 'Pekka 24', ores: { shiny: 963, glowy: 56, starry: 1 }, image_name: 'pekka' },
  { name: 'Titan 25', ores: { shiny: 1000, glowy: 57, starry: 1 }, image_name: 'titan' },
  { name: 'Titan 26', ores: { shiny: 1010, glowy: 58, starry: 1 }, image_name: 'titan' },
  { name: 'Titan 27', ores: { shiny: 1020, glowy: 59, starry: 1 }, image_name: 'titan' },
  { name: 'Dragon 28', ores: { shiny: 1030, glowy: 60, starry: 1 }, image_name: 'dragon' },
  { name: 'Dragon 29', ores: { shiny: 1040, glowy: 61, starry: 1 }, image_name: 'dragon' },
  { name: 'Dragon 30', ores: { shiny: 1050, glowy: 62, starry: 1 }, image_name: 'dragon' },
  { name: 'Electro 31', ores: { shiny: 1060, glowy: 62, starry: 2 }, image_name: 'electro' },
  { name: 'Electro 32', ores: { shiny: 1070, glowy: 63, starry: 2 }, image_name: 'electro' },
  { name: 'Electro 33', ores: { shiny: 1080, glowy: 64, starry: 2 }, image_name: 'electro' },
  { name: 'Legend', ores: { shiny: 1100, glowy: 65, starry: 2 }, image_name: 'legend' },
]
