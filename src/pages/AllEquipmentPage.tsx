import { HERO_SECTIONS, maxLevelFor } from '@/data/equipment'
import type { EquipmentItem } from '@/data/equipment'
import type { Rarity } from '@/logic/types'
import { useEquipmentStore } from '@/stores/equipmentStore'

export function AllEquipmentPage() {
  const levels = useEquipmentStore((s) => s.levels)
  const updateLevel = useEquipmentStore((s) => s.updateLevel)

  return (
    <div className="relative gap-4 justify-center px-4 sm:px-6 py-4 w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[repeat(3,minmax(0,260px))] lg:grid-cols-[repeat(4,minmax(0,260px))] xl:grid-cols-[repeat(6,minmax(0,260px))] place-content-start place-items-stretch mx-auto">
      {HERO_SECTIONS.map((section) => (
        <div
          key={section.title}
          className="rounded-xl border divide-y backdrop-blur-xl h-fit divide-primary border-primary bg-primary shadow-lg"
        >
          <div className="p-3 text-sm text-center center-text text-primary-dark">{section.title}</div>
          {section.items.map((item) => (
            <EquipmentRow key={item.name} item={item} level={levels[item.name] ?? 1} updateLevel={updateLevel} />
          ))}
        </div>
      ))}
    </div>
  )
}

function EquipmentRow({
  item,
  level,
  updateLevel,
}: {
  item: EquipmentItem
  level: number
  updateLevel: (name: string, level: number, cap: number, rarity: Rarity) => void
}) {
  const cap = maxLevelFor(item.rarity)
  return (
    <div className="flex items-center justify-between p-3">
      <div className="flex items-center gap-2">
        <img src={item.imageUrl} alt={item.name} width={48} height={48} className="aspect-square object-cover rounded" />
        <div className="flex flex-col justify-between">
          <span className="center-text">{item.name}</span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={cap}
              value={level.toString()}
              onChange={(e) => updateLevel(item.name, Number(e.target.value), cap, item.rarity)}
              className="input-field w-14 rounded-full px-2 py-1 text-center text-secondary bg-transparent border border-secondary"
            />
            <span className="center-text text-sm text-primary-dark">/ {cap}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
