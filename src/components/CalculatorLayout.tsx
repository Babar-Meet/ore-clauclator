import { Outlet } from 'react-router-dom'
import { OreResult } from '@/components/OreResult'
import { NavFab } from '@/components/NavFab'

export function CalculatorLayout() {
  return (
    <div className="min-h-dvh flex flex-col background-pattern">
      <div className="flex-1 overflow-y-auto scrollbar-slim pb-28 sm:pb-24">
        <Outlet />
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-20 flex flex-col sm:flex-row items-center justify-center gap-2 p-3 px-4 pointer-events-none">
        <div className="pointer-events-auto">
          <OreResult />
        </div>
        <div className="pointer-events-auto">
          <NavFab />
        </div>
      </div>
    </div>
  )
}
