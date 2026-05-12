/**
 * Route config — parity `5594` / `aF` from ores.sundell.dev.
 */
export const ROUTES = {
  home: '/',
  all: '/all',
  single: '/single',
  gain: '/gain',
} as const

export const NAV_LINKS: { label: string; path: (typeof ROUTES)[keyof typeof ROUTES] }[] = [
  { label: 'Homepage', path: ROUTES.home },
  { label: 'All equipment', path: ROUTES.all },
  { label: 'Single equipment', path: ROUTES.single },
  { label: 'Monthly gain calculator', path: ROUTES.gain },
]
