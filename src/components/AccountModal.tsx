import { useState } from 'react'
import { motion } from 'framer-motion'
import { EquipmentLoadError, loadEquipmentFromTag } from '@/api/loadEquipment'
import { useEquipmentStore } from '@/stores/equipmentStore'

export function AccountModal({ close }: { close: () => void }) {
  const loadItems = useEquipmentStore((s) => s.loadItems)
  const [tag, setTag] = useState({ value: '', error: '', loading: false })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTag((s) => ({ ...s, error: '', loading: true }))
    try {
      const rows = await loadEquipmentFromTag(tag.value)
      loadItems(rows)
      setTag((s) => ({ ...s, loading: false }))
      close()
    } catch (err) {
      const message =
        err instanceof EquipmentLoadError
          ? err.message
          : 'Unable to load account data. Try again.'
      setTag((s) => ({ ...s, error: message, loading: false }))
    }
  }

  return (
    <motion.div
      className="grid fixed inset-0 place-items-center bg-primary z-[100] p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={close}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        onMouseDown={(e) => e.stopPropagation()}
        className="mx-2 rounded-xl border backdrop-blur-xl bg-primary border-primary divide-y divide-primary max-w-md w-full"
      >
        <div className="flex flex-col gap-1 px-3 py-6 w-full sm:max-w-96 mx-auto">
          <h1 className="text-center">Load equipment data</h1>
          <p className="text-center text-primary-dark text-sm">
            Enter your Clash of Clans account tag to load your equipment data.
          </p>
        </div>
        <form onSubmit={onSubmit} className="flex gap-2 p-3 max-xs:flex-col">
          <input
            type="text"
            placeholder="#QYUJYJQ8C"
            value={tag.value}
            onChange={(e) => setTag({ value: e.target.value, error: '', loading: false })}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={!!tag.error}
            aria-describedby={tag.error ? 'account-tag-error' : undefined}
            className={`input-field flex-1 px-3 py-2 rounded-full border border-secondary text-secondary bg-transparent ${
              tag.error ? 'border-2 border-red-600' : ''
            }`}
          />
          <button
            type="submit"
            disabled={tag.loading}
            className="grid place-items-center py-2 w-24 rounded-full border bg-accent border-accent max-xs:w-full text-secondary transition hover:brightness-110 active:brightness-95"
          >
            {tag.loading ? '…' : 'Load'}
          </button>
        </form>
        {tag.error && (
          <p id="account-tag-error" className="py-3 text-sm text-center text-red-600">
            {tag.error}
          </p>
        )}
        <p className="px-3 pb-4 text-xs text-primary-dark text-center">
          Use your tag with or without <span className="text-primary">#</span>. Configure{' '}
          <code className="text-primary">VITE_EQUIPMENT_API</code> for local dev or use{' '}
          <span className="text-primary">/api/equipment</span> on Vercel.
        </p>
      </motion.div>
    </motion.div>
  )
}
