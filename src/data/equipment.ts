import type { Rarity } from '@/logic/types'
import { MAX_GAME_LEVEL } from '@/logic/levels'
import { addOres, spentToReachGameLevel } from '@/logic/formulas'
import type { Ores } from '@/logic/types'
import { emptyOres } from '@/logic/types'

export interface EquipmentItem {
  name: string
  rarity: Rarity
  imageUrl: string
}

function img(file: string) {
  return `/images/equipment/${file}`
}

/** Source chunk `8701` — grouped for hero sections (`688` HeroGrid). */
export const HERO_SECTIONS: { title: string; items: EquipmentItem[] }[] = [
  {
    title: 'Barbarian King',
    items: [
      { name: 'Barbarian Puppet', rarity: 'common', imageUrl: img('Barbarian_Puppet.webp') },
      { name: 'Rage Vial', rarity: 'common', imageUrl: img('Rage_Vial.webp') },
      { name: 'Earthquake Boots', rarity: 'common', imageUrl: img('Earthquake_Boots.webp') },
      { name: 'Vampstache', rarity: 'common', imageUrl: img('Vampstache.webp') },
      { name: 'Giant Gauntlet', rarity: 'epic', imageUrl: img('Giant_Gauntlet.webp') },
      { name: 'Spiky Ball', rarity: 'epic', imageUrl: img('Spiky_Ball.webp') },
      { name: 'Snake Bracelet', rarity: 'epic', imageUrl: img('Snake_Bracelet.webp') },
      { name: 'Stick Horse', rarity: 'epic', imageUrl: img('Stick_Horse.webp') },
    ],
  },
  {
    title: 'Archer Queen',
    items: [
      { name: 'Archer Puppet', rarity: 'common', imageUrl: img('Archer_Puppet.webp') },
      { name: 'Invisibility Vial', rarity: 'common', imageUrl: img('Invisibility_Vial.webp') },
      { name: 'Giant Arrow', rarity: 'common', imageUrl: img('Giant_Arrow.webp') },
      { name: 'Healer Puppet', rarity: 'common', imageUrl: img('Healer_Puppet.webp') },
      { name: 'Frozen Arrow', rarity: 'epic', imageUrl: img('Frozen_Arrow.webp') },
      { name: 'Magic Mirror', rarity: 'epic', imageUrl: img('Magic_Mirror.webp') },
      { name: 'Action Figure', rarity: 'epic', imageUrl: img('Action_Figure.webp') },
    ],
  },
  {
    title: 'Minion Prince',
    items: [
      { name: 'Henchmen Puppet', rarity: 'common', imageUrl: img('Henchmen_Puppet.webp') },
      { name: 'Dark Orb', rarity: 'common', imageUrl: img('Dark_Orb.webp') },
      { name: 'Metal Pants', rarity: 'common', imageUrl: img('Metal_Pants.webp') },
      { name: 'Noble Iron', rarity: 'common', imageUrl: img('Noble_Iron.webp') },
      { name: 'Dark Crown', rarity: 'epic', imageUrl: img('Dark_Crown.webp') },
      { name: 'Meteor Staff', rarity: 'epic', imageUrl: img('Meteor_Staff.webp') },
    ],
  },
  {
    title: 'Grand Warden',
    items: [
      { name: 'Eternal Tome', rarity: 'common', imageUrl: img('Eternal_Tome.webp') },
      { name: 'Life Gem', rarity: 'common', imageUrl: img('Life_Gem.webp') },
      { name: 'Rage Gem', rarity: 'common', imageUrl: img('Rage_Gem.webp') },
      { name: 'Healing Tome', rarity: 'common', imageUrl: img('Healing_Tome.webp') },
      { name: 'Fireball', rarity: 'epic', imageUrl: img('Fireball.webp') },
      { name: 'Lavaloon Puppet', rarity: 'epic', imageUrl: img('Lavaloon_Puppet.webp') },
      { name: 'Heroic Torch', rarity: 'epic', imageUrl: img('Heroic_Torch.webp') },
    ],
  },
  {
    title: 'Royal Champion',
    items: [
      { name: 'Royal Gem', rarity: 'common', imageUrl: img('Royal_Gem.webp') },
      { name: 'Seeking Shield', rarity: 'common', imageUrl: img('Seeking_Shield.webp') },
      { name: 'Hog Rider Puppet', rarity: 'common', imageUrl: img('Hog_Rider_Puppet.webp') },
      { name: 'Haste Vial', rarity: 'common', imageUrl: img('Haste_Vial.webp') },
      { name: 'Rocket Spear', rarity: 'epic', imageUrl: img('Rocket_Spear.webp') },
      { name: 'Electro Boots', rarity: 'epic', imageUrl: img('Electro_Boots.webp') },
      { name: 'Frost Flake', rarity: 'epic', imageUrl: img('Frost_Flake.webp') },
    ],
  },
  {
    title: 'Dragon Duke',
    items: [
      { name: 'Fire Heart', rarity: 'common', imageUrl: img('Fire_Heart.webp') },
      { name: 'Flame Blower', rarity: 'common', imageUrl: img('Flame_Blower.webp') },
      { name: 'Stun Blaster', rarity: 'common', imageUrl: img('Stun_Blaster.webp') },
      { name: 'Electro Fangs', rarity: 'common', imageUrl: img('Electro_Fangs.webp') },
      { name: 'Rocket Backpack', rarity: 'epic', imageUrl: img('Rocket_Backpack.webp') },
    ],
  },
]

export const ALL_EQUIPMENT: EquipmentItem[] = HERO_SECTIONS.flatMap((s) => s.items)

export function maxLevelFor(rarity: Rarity): number {
  return MAX_GAME_LEVEL[rarity]
}

/** Full ore cost to max one item (game level 18 / 27). */
export function maxCostOneItem(rarity: Rarity): Ores {
  return spentToReachGameLevel(rarity, MAX_GAME_LEVEL[rarity])
}

/** Total ores if every item is maxed (reference store `m()`). */
export const TOTAL_ORES_IF_ALL_MAX: Ores = ALL_EQUIPMENT.reduce(
  (acc, item) => addOres(acc, maxCostOneItem(item.rarity)),
  emptyOres(),
)
