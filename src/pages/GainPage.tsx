import type { ReactNode } from 'react'
import { LEAGUES } from '@/data/leagues'
import { markerRange } from '@/logic/markers'
import { TRADER_GEM, TRADER_MEDAL } from '@/data/trader'
import { capitalizeOre } from '@/logic/formulas'
import { WAR_TH_RANGE } from '@/data/warTownHall'
import type { TraderOreKey } from '@/data/trader'
import { useGainStore } from '@/stores/gainStore'

const TH_MARKERS = markerRange(8, 10)
const ATK_MARKERS = markerRange(0, 8)

export function GainPage() {
  return (
    <div className="max-w-md mx-auto w-full divide-y divide-primary border border-primary rounded-xl backdrop-blur-xl bg-primary overflow-hidden my-6 shadow-lg">
      <LeagueSlider />
      <TownHallSlider />
      <AttacksSlider />
      <WinRatioSlider />
      <TraderSection mode="medal" />
      <TraderSection mode="gem" />
    </div>
  )
}

function LeagueSlider() {
  const league = useGainStore((s) => s.league)
  const setLeague = useGainStore((s) => s.setLeague)
  const row = LEAGUES[league]
  return (
    <Field label="Current trophies">
      <RangeControl
        value={league}
        onChange={setLeague}
        min={0}
        max={LEAGUES.length - 1}
        step={1}
        display={
          <div className="flex gap-2 justify-center items-center">
            <img
              src={`/images/leagues/${row.image_name}.webp`}
              alt={row.name}
              width={32}
              height={32}
              className="object-contain"
            />
            <span>{row.name}</span>
          </div>
        }
      />
    </Field>
  )
}

function TownHallSlider() {
  const townHall = useGainStore((s) => s.townHall)
  const setTownHall = useGainStore((s) => s.setTownHall)
  return (
    <Field label="War Town Hall">
      <RangeControl
        value={townHall}
        onChange={setTownHall}
        min={WAR_TH_RANGE.min}
        max={WAR_TH_RANGE.max}
        step={1}
        markers={TH_MARKERS}
      />
    </Field>
  )
}

function AttacksSlider() {
  const attacks = useGainStore((s) => s.attacks)
  const setAttacks = useGainStore((s) => s.setAttacks)
  return (
    <Field label="War attacks per week">
      <RangeControl value={attacks} onChange={setAttacks} min={0} max={7} step={1} markers={ATK_MARKERS} />
    </Field>
  )
}

function WinRatioSlider() {
  const winRatio = useGainStore((s) => s.winRatio)
  const setWinRatio = useGainStore((s) => s.setWinRatio)
  return (
    <Field label="War win ratio">
      <RangeControl
        value={winRatio}
        onChange={setWinRatio}
        min={0}
        max={1}
        step={0.01}
        format={(v) => `${(v * 100).toFixed(0)}%`}
      />
    </Field>
  )
}

function TraderSection({ mode }: { mode: 'medal' | 'gem' }) {
  const medalVals = useGainStore((s) => s.traderMedalValues)
  const gemVals = useGainStore((s) => s.traderGemValues)
  const setTrader = useGainStore((s) => s.setTraderOres)

  const label = mode === 'medal' ? 'Ores from Trader per week (raid medals)' : 'Ores from Trader per week (gems)'

  return (
    <Field label={label}>
      <div className="space-y-3">
        {(['shiny', 'glowy', 'starry'] as TraderOreKey[]).map((k) => {
          const pack = mode === 'medal' ? TRADER_MEDAL[k] : TRADER_GEM[k]
          const value = mode === 'medal' ? medalVals[k] : gemVals[k]
          const maxIdx = pack.values.length - 1
          return (
            <RangeControl
              key={`${mode}-${k}`}
              value={value}
              onChange={(i) => setTrader(mode, k, i)}
              min={0}
              max={maxIdx}
              step={1}
              display={
                <TraderOrePreview mode={mode} ore={k} sliderIndex={value} />
              }
            />
          )
        })}
      </div>
    </Field>
  )
}

function TraderOrePreview({
  mode,
  ore,
  sliderIndex,
}: {
  mode: 'medal' | 'gem'
  ore: TraderOreKey
  sliderIndex: number
}) {
  const pack = mode === 'medal' ? TRADER_MEDAL[ore] : TRADER_GEM[ore]
  const amount = pack.values[sliderIndex]
  const cost = pack.cost * sliderIndex
  const misc = mode === 'medal' ? '/images/misc/Raid_Medal.webp' : '/images/misc/Gem.webp'
  return (
    <div className="flex gap-2 justify-center items-center">
      <img src={`/images/ores/${capitalizeOre(ore)}.webp`} alt={ore} width={24} height={24} className="object-contain" />
      <span className={sliderIndex === 0 ? 'text-primary-dark text-base' : ''}>{amount}</span>
      {sliderIndex > 0 && (
        <>
          <img src={misc} alt="" width={16} height={16} className="object-contain" />
          <span className="text-sm text-primary-dark">{cost}</span>
        </>
      )}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-6 py-3">
      <div className="text-xs text-primary-dark">{label}</div>
      {children}
    </div>
  )
}

function RangeControl({
  value,
  onChange,
  min,
  max,
  step = 1,
  markers,
  format,
  display,
}: {
  value: number
  onChange: (n: number) => void
  min: number
  max: number
  step?: number
  markers?: number[]
  format?: (v: number) => string
  display?: ReactNode
}) {
  const span = max - min || 1
  const m = (value - min) / span
  const body =
    display ??
    (format ? (
      <span className="text-xl font-bold">{format(value)}</span>
    ) : markers ? (
      <div className="flex justify-between items-center px-1 w-full">
        {markers.map((mk) => (
          <span
            key={mk}
            className={`flex justify-center items-center w-[10px] text-primary-dark ${mk === value ? 'text-primary text-xl font-bold drop-shadow-[0_0px_2px_rgb(0,0,0)]' : ''}`}
          >
            {mk}
          </span>
        ))}
      </div>
    ) : (
      <span className="text-xl font-bold">{value}</span>
    ))

  return (
    <div>
      <div className="relative w-full select-none touch-none h-6">
        <div className="absolute top-1/2 left-0 w-full h-2 rounded-full bg-primary -translate-y-1/2" />
        <div
          className="absolute top-1/2 left-0 h-2 bg-accent rounded-full -translate-y-1/2"
          style={{ width: `${m * 100}%` }}
        />
        <input
          type="range"
          className="range-thumb w-full h-6 bg-transparent appearance-none pointer-events-auto z-10 relative"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const n = Number(e.target.value)
            onChange(n)
            if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(30)
          }}
        />
      </div>
      <div className="text-center mt-1">{body}</div>
    </div>
  )
}
