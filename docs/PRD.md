# Product Requirements — CoC Ore Calculator (ores.sundell.dev clone)

Reference: [Ore Calculator](https://ores.sundell.dev/) ([Clashify successor note](https://www.clashify.app/)).  
This document captures behaviour and UI derived from the live Next.js app (bundles analyzed May 2026).

## 1. Purpose

Unofficial **Clash of Clans Hero Equipment** tooling to:

- Estimate **total ore** needed to max **all** equipment (per hero grids).
- Estimate ore for a **single** equipment upgrade path (level range, rarity).
- Estimate **monthly ore income** from league daily drops, Clan War League rewards, and Trader (Raid Medals / Gems).

## 2. Personas

- **Planner**: wants remaining ores after setting current levels on all items.
- **Upgrade path**: compares common (max level 18) vs epic (max level 27) segment costs.
- **Income**: tunes league, war attacks, win ratio, and weekly Trader purchases.

## 3. Routes (SPA)

| Route | Name | Summary |
|-------|------|---------|
| `/` | Home | Landing: title, subtitle, three navigation cards, Clashify promo link. |
| `/all` | Max all equipment | Per-item level (0…max), images, running **spent** ore per item; **global remaining** vs **total to max**; nav actions: load account tag, reset levels, optional “days to finish”. |
| `/single` | Single equipment | Rarity, min/max level inputs; shows ore cost for that **slice** of the upgrade table; optional days estimate. |
| `/gain` | Monthly ore gain | Sliders/inputs for league, war TH, weekly attacks, win %, Trader medal/gem weekly packs; shows **monthly** ore totals. |

404: simple not-found message (parity with generic Next 404 copy optional).

## 4. Global layout (non-home)

- **Background**: dotted grid pattern (`background-pattern`) over dark theme; CSS variables for `--primary`, `--accent`, etc.
- **Bottom ore strip** (`OreResult`): three columns Shiny / Glowy / Starry with icons. Context-aware value:
  - `/single`: ore from single-equipment calculator.
  - `/all`: **remaining** ores to max everything (total max minus spent for configured levels).
  - `/gain`: **monthly** projected ores.
- Tapping the strip (on `/all` and `/single`) toggles **“days to finish”** subtext:  
  `days ≈ floor(oreNeeded / (monthlyRate / 30))` using monthly rate from **Gain** store (shows “Infinite” when divisor is 0 for Starry edge cases).
- **Floating nav** (hamburger): opens menu with:
  - **All equipment only**: “Load from account”, “Reset levels”.
  - **All or Single**: toggle “Show / Hide days to finish”.
  - Links: Homepage, All equipment, Single equipment, Monthly gain calculator.
- **Account modal** (`/all`): title “Load equipment data”, copy about CoC player tag, text field, **Load** button, validation error states.

## 5. Feature details

### 5.1 Home

- H1: “Clash of Clans Equipment Calculators”.
- Subtitle: ore for max all / single / monthly gain (note source typo “caluclate” may be preserved for fidelity).
- Three cards with background images `bg-first`, `bg-second`, `bg-third`, overlay, arrow icon; links to `/all`, `/single`, `/gain`.
- Footer: “New & Improved calculator available at: www.clashify.app”.

### 5.2 Max all (`/all`)

- Hero sections: **Barbarian King**, **Archer Queen**, **Minion Prince**, **Grand Warden**, **Royal Champion**, **Dragon Duke**.
- Each row: equipment icon (48×48), name, numeric level / max (`/ max`).
- Max level: **18** for common, **27** for epic (array length drives max).
- **Total ore to max**: sum over all items of full-rarity table totals.
- **Spent ore** per item: cumulative cost from level `0` → chosen level = sum of per-level rows `slice(0, level)`.
- **Remaining**: total max − Σ spent (per ore type).
- Persist equipment levels in **localStorage** (zustand persist parity).
- **Load from account**: server-backed in production app; clone should accept the same UX with a **pluggable API** (mock/dev stub documented in `FORMULAS.md`).

### 5.3 Single (`/single`)

- Title: “Upgrade cost calculator”.
- Description: rarity + level range.
- Rarity: Common / Epic radio (switching to Common clamps max level ≤ 18).
- Min/max level inputs, range label “Level range (1–{max})”.
- Persist `rarity`, `minLevel`, `maxLevel` in localStorage.
- Cost = `sum(perLevelTable[rarity].slice(minLevel, maxLevel))`.

### 5.4 Monthly gain (`/gain`)

- **Current trophies** (league index 0…34): maps to `uv` league table; shows league name + badge image.
- **War Town Hall** 8–17: weekly war ore baseline per type from `mS[th]`.
- **War attacks per week** 0–7; markers on slider.
- **War win ratio** 0–100% (stored 0–1).
- **Trader (Raid Medals)** per ore type: discrete slider 0…2 mapping to ore amounts; display pack size and medal cost (`xR` table).
- **Trader (Gems)** per ore type: slider capped by `b6[type].values.length - 1`; shows gem cost.
- Persist league, TH, attacks, win ratio, trader selections.
- **Monthly total** = `30 × dailyLeague + warMonthly + Σ traderMedal + Σ traderGem` (see `FORMULAS.md`).

## 6. Non-goals

- Official Supercell endorsement (include fan-content disclaimer optional).
- Backend for live player tag scraping (out of scope unless API URL provided).

## 7. Analytics

Original site references Google Analytics (`G-9J3ZNM8FWP`). Optional env flag to inject GA.

## 8. Assets

- Ore icons: `/images/ores/Shiny.webp`, `Glowy.webp`, `Starry.webp`.
- Equipment: `/images/equipment/<Name>.webp` (names as in data).
- Backgrounds: `/images/backgrounds/1.jpg`, `2.png`, `3.jpg`.
- Leagues: `/images/leagues/<image_name>.webp`.
- Misc: Raid Medal, Gem icons.

## 9. Acceptance criteria

- All four routes render; navigation and ore strip match described behaviour.
- Numeric outputs match reference formulas on fixed test vectors (see `FORMULAS.md`).
- Responsive layout per Tailwind breakpoints used on source (sm/md/lg/xl grids on `/all`).
