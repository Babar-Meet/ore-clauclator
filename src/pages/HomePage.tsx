import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <div className="background-pattern grid min-h-dvh grid-rows-[1fr_auto_1fr] justify-center">
      <div className="flex items-center">
        <div className="max-w-2xl space-y-2 px-6 text-center">
          <h1>Clash of Clans Equipment Calculators</h1>
          <p className="text-sm text-primary-dark">
            Calculate how many ores you need to max all equipment, a single equipment or calculate monthly ore gain.
          </p>
        </div>
      </div>
      <div className="p-3 space-y-3">
        <Link
          className="block overflow-hidden relative text-center bg-center bg-cover rounded-xl border-2 border-black/30 bg-first"
          to="/all"
        >
          <div className="flex gap-2 justify-center items-center py-4 bg-black/60 max-sm:text-sm">
            <span className="center-text drop-shadow-xs">Max all equipments</span>
            <span className="icon-mask icon-arrow-right text-xl" />
          </div>
        </Link>
        <Link
          className="block overflow-hidden relative text-center bg-center bg-cover rounded-xl border-2 border-black/30 bg-second"
          to="/single"
        >
          <div className="flex gap-2 justify-center items-center py-4 bg-black/60 max-sm:text-sm">
            <span className="center-text drop-shadow-xs">Upgrade single equipment</span>
            <span className="icon-mask icon-arrow-right text-xl" />
          </div>
        </Link>
        <Link
          className="block overflow-hidden relative text-center bg-center bg-cover rounded-xl border-2 border-black/30 bg-third"
          to="/gain"
        >
          <div className="flex gap-2 justify-center items-center py-4 bg-black/60 max-sm:text-sm">
            <span className="center-text drop-shadow-xs">Monthly ore gain</span>
            <span className="icon-mask icon-arrow-right text-xl" />
          </div>
        </Link>
      </div>
      <div className="flex flex-col items-center justify-center pb-6">
        <span className="text-primary-dark text-sm">New &amp; Improved calculator available at:</span>
        <a href="https://www.clashify.app/" className="text-primary underline" target="_blank" rel="noreferrer">
          www.clashify.app
        </a>
      </div>
    </div>
  )
}
