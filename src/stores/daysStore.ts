import { create } from 'zustand'

interface DaysState {
  showDaysToFinish: boolean
  toggleShowDaysToFinish: (v?: boolean) => void
}

export const useDaysStore = create<DaysState>((set, get) => ({
  showDaysToFinish: false,
  toggleShowDaysToFinish: (v) => {
    if (typeof v === 'boolean') set({ showDaysToFinish: v })
    else set({ showDaysToFinish: !get().showDaysToFinish })
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(20)
  },
}))
