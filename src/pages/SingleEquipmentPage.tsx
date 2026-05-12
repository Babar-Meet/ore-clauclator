import { useEffect, useState } from 'react'
import type { Rarity } from '@/logic/types'
import { useSingleOresStore } from '@/stores/singleOresStore'

const MAX_COMMON = 18
const MAX_EPIC = 27

export function SingleEquipmentPage() {
  const [rarity, setRarity] = useState<Rarity>('common')
  const [minLevel, setMinLevel] = useState(1)
  const [maxLevel, setMaxLevel] = useState(1)
  const calculateOres = useSingleOresStore((s) => s.calculateOres)

  const maxV = rarity === 'common' ? MAX_COMMON : MAX_EPIC

  useEffect(() => {
    const lo = Math.min(minLevel, maxLevel)
    const hi = Math.max(minLevel, maxLevel)
    calculateOres(rarity, lo, hi)
  }, [rarity, minLevel, maxLevel, calculateOres])

  useEffect(() => {
    const r = localStorage.getItem('rarity') as Rarity | null
    const mn = localStorage.getItem('minLevel')
    const mx = localStorage.getItem('maxLevel')
    if (r === 'common' || r === 'epic') setRarity(r)
    if (mn) setMinLevel(Math.max(1, Number(mn)))
    if (mx) setMaxLevel(Math.max(1, Number(mx)))
  }, [])

  function updateRarity(next: Rarity) {
    setRarity(next)
    if (next === 'common') {
      setMinLevel((m) => Math.min(m, MAX_COMMON))
      setMaxLevel((m) => Math.min(m, MAX_COMMON))
    }
    localStorage.setItem('rarity', next)
  }

  function setMin(v: number) {
    const L = Math.max(1, Math.min(Number(v), maxV))
    setMinLevel(L)
    localStorage.setItem('minLevel', String(L))
  }

  function setMax(v: number) {
    const L = Math.max(1, Math.min(Number(v), maxV))
    setMaxLevel(L)
    localStorage.setItem('maxLevel', String(L))
  }

  return (
    <div className="flex overflow-hidden relative flex-col justify-center space-y-3 w-full h-full max-w-md mx-auto px-4 pt-6 pb-6">
      <div className="p-3 rounded-2xl border backdrop-blur-xl bg-primary border-primary shadow-lg">
        <div className="pt-3 pb-6 space-y-1 text-center center-text">
          <h1>Upgrade cost calculator</h1>
          <p className="text-sm text-center text-primary-dark">
            Enter the rarity and level range of the equipment you want to upgrade
          </p>
        </div>

        <div>
          <div className="p-3 pb-2 text-xs center-text text-primary-dark">Equipment Rarity</div>
          <div className="flex flex-col gap-2 p-3 pt-0">
            <label className="flex gap-3 items-center">
              <input
                type="radio"
                name="rarity"
                checked={rarity === 'common'}
                onChange={() => updateRarity('common')}
              />
              Common
            </label>
            <label className="flex gap-3 items-center">
              <input type="radio" name="rarity" checked={rarity === 'epic'} onChange={() => updateRarity('epic')} />
              Epic
            </label>
          </div>
        </div>

        <div className="pb-3">
          <div className="p-3 pb-2 text-xs center-text text-primary-dark">
            Level range (1–{maxV})
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <div className="px-3">
              <input
                type="number"
                min={1}
                max={maxV}
                value={minLevel.toString()}
                onChange={(e) => {
                  const n = Number(e.target.value)
                  if (!Number.isNaN(n)) setMin(n)
                }}
                className="input-field px-3 py-1 w-full rounded-full border text-secondary placeholder:text-primary-light border-secondary bg-transparent"
              />
            </div>
            <span className="text-xs">to</span>
            <div className="px-3">
              <input
                type="number"
                min={1}
                max={maxV}
                value={maxLevel.toString()}
                onChange={(e) => {
                  const n = Number(e.target.value)
                  if (!Number.isNaN(n)) setMax(n)
                }}
                className="input-field px-3 py-1 w-full rounded-full border text-secondary placeholder:text-primary-light border-secondary bg-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
