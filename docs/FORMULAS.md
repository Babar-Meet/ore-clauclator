# Formulas & static tables — Ore Calculator

Source: minified Next.js chunks from [ores.sundell.dev](https://ores.sundell.dev/) (`6752`, `8787`, `4611`, `688`, `1025`, `5878`).  
TypeScript implementations live in `src/logic/formulas.ts` (authoritative for the app build).

## 1. Ore types

Three independent resources: **shiny**, **glowy**, **starry** (`Ores` struct).

## 2. Per-level upgrade tables (`8787`)

Each rarity is an array `costs` (length **19** common / **28** epic). **In-game levels are 1-based**: **1…18** common, **1…27** epic. There is **no level 0** in the UI.

- **common**: indices `0…18` (length 19); max hero equipment **game level 18** → slice uses end index **19**.
- **epic**: indices `0…27` (length 28); max game level **27** → slice end **28**.

**Cumulative ore** to be at 1-based game level `L` (matches `slice(0, end)`):

```text
end = (L <= 1) ? 1 : (L >= MAX) ? costs.length : L
spent(L) = sum(costs[0] .. costs[end - 1])
```

**Segment** (single calculator) from game level `min` to `max` inclusive, `min ≤ max`:

```text
if min == max → 0
end = (max >= MAX) ? costs.length : max + 1
segment = slice(min, end)
```

### Single-equipment calculator

Uses inclusive min/max levels (1…MAX) with the segment formula above.

### All-equipment grid

Spent ores at game level `L` uses the same `spent(L)` / `slice(0, end)` mapping; inputs are clamped to **1…MAX** (not 0, not above max).

**Total to max all**: for each equipment item, sum **full** rarity table; add across all items (`Q7` list).

**Remaining**:

```text
remaining = totalMaxAll − sum_over_items(spent(item))
```

## 3. War ore (`6752` module `nR`)

Given per-win ore component `e`, win ratio `a` ∈ [0,1], and `r` = **4.33 × weeklyWarAttacks**:

```javascript
function warOreComponent(e: number, a: number, r: number): number {
  const s = Math.floor(r * a);
  return Math.floor(e * s + 0.5 * e * (r - s));
}
```

Applied separately to shiny, glowy, starry using `mS[townHall]` base triple.

**Monthly war ore** (same formula multiplied implicitly through monthly aggregation):

The gain store computes `monthlyWarOres` from `calculateWarOres` using `nR(thOre, winRatio, 4.33 * attacks)` per component.

## 4. Monthly gain (`fd`)

Let:

- `dailyOres` = league daily from `uv[leagueIndex].ores`
- `monthlyWarOres` = war contribution (already scaled through `nR` and weekly→monthly pattern in store)
- `monthlyTraderOresMedal[type]` = `4.33 * xR[type].values[sliderIndex]`
- `monthlyTraderOresGem[type]` = `4.33 * b6[type].values[sliderIndex]`

Aggregated monthly (from `6752`):

```text
monthly.shiny =
  30 * dailyOres.shiny
  + monthlyWarOres.shiny
  + sum_types(monthlyTraderOresGem[type].shiny + monthlyTraderOresMedal[type].shiny)
```

(and likewise for glowy, starry; **note:** the store holds per-type trader totals merged in `calculateMonthlyOres`).

Constant **4.33** ≈ average weeks per month.

## 5. Days to finish (`NO`)

```text
days(oreNeeded, monthlyRate) = floor(oreNeeded / (monthlyRate / 30))
```

If `monthlyRate === 0`, Starry can show **“Infinite”** (reference checks `Number.isFinite`).

## 6. Trader tables (`4611`)

### Raid medals (`xR`)

- shiny: `values [0, 500, 1000]`, `cost` 350 medals per step level?
- glowy: `values [0, 50, 100]`, `cost` 300
- starry: `values [0, 5, 10]`, `cost` 350

(Slider indexes these `values`; ore amount is `values[index]`; UI shows `cost * index` for medals spent — see source `m` component.)

### Gems (`b6`)

- shiny: `values [0, 300, 600, 900, 1200, 1500]`, `cost` 150 gems
- glowy: `values [0, 60, 120]`, `cost` 150
- starry: `values [0, 15]`, `cost` 275

## 7. League daily ore (`uv`)

34 league steps + Legend; each row `{ name, ores: { shiny, glowy, starry }, image_name }`.  
Indexed `0` = Unranked, … `34` = Legend (see `src/data/leagues.ts`).

## 8. War Town Hall base (`mS`)

Keys 8–17 → `{ shiny, glowy, starry }` per **win / week scaling** used inside `nR` (see data file).

## 9. Account import (reference)

Original calls a **server action** `getEquipmentData(tag)` returning `{ name, level, maxLevel }[]`.  
This repo provides a **mock** or configurable `VITE_EQUIPMENT_API` hook; validation regex:

```regex
^[#PYLQGRJCUV0289]+$
```

(tag normalized to uppercase).
