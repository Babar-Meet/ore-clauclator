import { useLocation } from 'react-router-dom'
import { useGainStore } from '@/stores/gainStore'
import { useSingleOresStore } from '@/stores/singleOresStore'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { useDaysStore } from '@/stores/daysStore'
import { daysToFinishForType } from '@/logic/formulas'
import type { OreT } from '@/logic/types'

function oreImg(t: OreT) {
  return `/images/ores/${t === 'shiny' ? 'Shiny' : t === 'glowy' ? 'Glowy' : 'Starry'}.webp`
}

export function OreResult() {
  const path = useLocation().pathname
  const { showDaysToFinish, toggleShowDaysToFinish } = useDaysStore()
  const remaining = useEquipmentStore((s) => s.remainingOres)
  const gainOres = useGainStore((s) => s.ores)
  const singleOres = useSingleOresStore((s) => s.ores)

  const display =
    path === '/single' ? singleOres : path === '/all' ? remaining : path === '/gain' ? gainOres : null
  const showDaysRow = (path === '/single' || path === '/all') && display

  if (!display) return null

  return (
    <button
      type="button"
      onClick={() => showDaysRow && toggleShowDaysToFinish()}
      className="space-y-2 py-2 rounded-full border backdrop-blur-xl bg-primary border-primary max-sm:flex-1 sm:w-80 pointer-events-auto transition hover:border-accent hover:bg-black/50 active:scale-[0.99]"
    >
      <div className="flex justify-around items-center px-6 gap-6">
        {(['shiny', 'glowy', 'starry'] as const).map((k) => (
          <OreCol
            key={k}
            oreType={k}
            value={display[k]}
            monthly={gainOres[k]}
            showDays={!!showDaysToFinish && !!showDaysRow}
          />
        ))}
      </div>
    </button>
  )
}

function OreCol({
  oreType,
  value,
  monthly,
  showDays,
}: {
  oreType: OreT
  value: number
  monthly: number
  showDays: boolean
}) {
  const d = daysToFinishForType(value, monthly)
  const sub =
    showDays &&
    (!Number.isFinite(d) ? (
      <span className="text-xs text-primary-dark">Infinite</span>
    ) : (
      <span className="text-xs text-primary-dark">{d}d</span>
    ))

  return (
    <div className="flex xs:gap-1.5 items-center justify-center max-xs:flex-col">
      <img src={oreImg(oreType)} alt={oreType} width={24} height={24} className="object-contain aspect-square" />
      <div className={`flex flex-col items-start max-xs:items-center ${oreType === 'shiny' && value === 0 ? 'text-primary-dark text-base' : ''}`}>
        <span>{value.toFixed(0)}</span>
        {sub}
      </div>
    </div>
  )
}
