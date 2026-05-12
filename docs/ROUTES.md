# Route map — Ore Calculator SPA

Single-page application routing (React Router). Aligns with [ores.sundell.dev](https://ores.sundell.dev/) (`(calculators)` group in Next source).

| Path | Page component | Primary data / store |
|------|----------------|----------------------|
| `/` | `HomePage` | None (static links) |
| `/all` | `AllEquipmentPage` | `useEquipmentStore`, hero/equipment metadata |
| `/single` | `SingleEquipmentPage` | `useSingleOresStore` (or inline zustand) for `ores` |
| `/gain` | `GainPage` | `useGainStore` |

## Layout hierarchy

```
App
├── (all pages) BackgroundPattern
├── Outlet (page content)
├── OreResult (fixed bottom strip; hidden or different on home — source shows it on calculator layout)
└── NavButton (FAB hamburger)
```

**Note:** On the reference site, the home page uses a three-row grid **without** the calculator chrome; calculators use a shared layout with `OreResult` + nav. This project mirrors that: `/` is minimal; `/all`, `/single`, `/gain` use `CalculatorLayout`.

## Deep links

All routes are shallow; no query params required. Optional future: `?tag=` for account preload.

## Navigation labels (exact strings)

From bundle `aF` / `5594`:

1. Homepage → `/`
2. All equipment → `/all`
3. Single equipment → `/single`
4. Monthly gain calculator → `/gain`

## External

- Clashify: `https://www.clashify.app` (promotional link on home).
