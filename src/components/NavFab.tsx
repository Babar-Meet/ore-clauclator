import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '@/routes'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { useDaysStore } from '@/stores/daysStore'
import { AccountModal } from '@/components/AccountModal'

export function NavFab() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const path = useLocation().pathname
  const reset = useEquipmentStore((s) => s.reset)
  const { showDaysToFinish, toggleShowDaysToFinish } = useDaysStore()

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!menuOpen) return
      if (btnRef.current?.contains(e.target as Node)) return
      if (menuRef.current?.contains(e.target as Node)) return
      setMenuOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [menuOpen])

  return (
    <>
      <div className="relative">
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              ref={menuRef}
              initial={{ height: 0, width: 0, opacity: 0 }}
              animate={{ height: 'auto', width: 'max-content', opacity: 1 }}
              exit={{ height: 0, width: 0, opacity: 1 }}
              transition={{ duration: 0.1, ease: 'anticipate' }}
              className="flex overflow-hidden absolute bottom-full left-1/2 z-10 flex-col mb-2 whitespace-nowrap rounded-xl border divide-y backdrop-blur-xl text-start bg-black/60 border-primary divide-primary -translate-x-1/2 shadow-lg"
            >
              {path === '/all' && (
                <>
                  <button
                    type="button"
                    className="flex gap-2 items-center px-4 py-3 center-text transition hover:bg-black/40"
                    onClick={() => {
                      setAccountOpen(true)
                      setMenuOpen(false)
                    }}
                  >
                    <span className="icon-mask icon-cloud text-xl" /> Load from account
                  </button>
                  <button
                    type="button"
                    className="flex gap-2 items-center px-4 py-3 center-text transition hover:bg-black/40"
                    onClick={() => reset()}
                  >
                    <span className="icon-mask icon-refresh text-xl" /> Reset levels
                  </button>
                </>
              )}
              {(path === '/all' || path === '/single') && (
                <button
                  type="button"
                  className="flex gap-2 items-center px-4 py-3 center-text transition hover:bg-black/40"
                  onClick={() => toggleShowDaysToFinish()}
                >
                  <span className={`icon-mask ${showDaysToFinish ? 'icon-eye' : 'icon-eye'} text-xl`} />
                  {showDaysToFinish ? 'Hide days to finish' : 'Show days to finish'}
                </button>
              )}
              {NAV_LINKS.map(({ label, path: to }) => (
                <Link
                  key={to}
                  to={to}
                  className={`py-3 px-4 center-text text-primary-dark transition hover:text-primary hover:bg-black/40 ${
                    path === to ? 'text-primary' : ''
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          ref={btnRef}
          type="button"
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((o) => !o)
            if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(20)
          }}
          className="grid relative place-items-center p-4 rounded-full max-xs:h-20 h-16 aspect-square transition hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="absolute inset-0 rounded-full border border-primary bg-black/60 backdrop-blur-sm" />
          <span className="icon-mask icon-menu text-2xl relative z-10" />
        </button>
      </div>

      <AnimatePresence>
        {accountOpen && <AccountModal close={() => setAccountOpen(false)} />}
      </AnimatePresence>
    </>
  )
}
