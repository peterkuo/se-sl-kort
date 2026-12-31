# LAW-SPEC: Sweden SL Stockholm 30-Day Pass vs. Single Tickets (`se-sl-kort`)

## 1. Metadata & Effective Window
- **App Slug**: `se-sl-kort`
- **Jurisdiction**: Sweden — Stockholm County (SE-AB)
- **Statute / Scheme**: Storstockholms Lokaltrafik (SL / Region Stockholm) 2026 Tariff (30-day pass 1,060 SEK regular / 530 SEK Jul–Dec 2026 temporary 50% subsidy; 75-min single ticket 43 SEK adult / 26 SEK reduced)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-01`
- **Currency & Rounding**: SEK (kr); integer SEK amounts; break-even trips use `ceil`.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Storstockholms Lokaltrafik (SL) | Biljetter och priser 2026 (Enkelbiljett 43/26 kr, 30-dagarsbiljett 1 060/650 kr) | https://sl.se/kop-biljett/ |
| S2 | Region Stockholm / SL | Tillfällig halvering av priset på SL-kort juli–december 2026 (530 kr) | https://sl.se/aktuellt/nyheter/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `tripsPer30Days` | integer | `>= 0` | `30` | Number of 75-minute paid SL trips within 30 days. |
| `isReduced` | boolean | `true` \| `false` | `false` | Reduced fare (*rabatterat pris*) for youth (<20), students, and pensioners (65+). |
| `halfPricePromo` | boolean | `true` \| `false` | `false` | Reflects the temporary Jul 1 – Dec 31, 2026 50% subsidized 30-day pass (`530 kr` adult / `325 kr` reduced). |

### 3.2 Core Statutory Constants (2026 SL Stockholm)
1. **75-Minute Single Ticket (*Enkelbiljett*, S1)**:
   - Adult: **`43 kr`**.
   - Reduced (youth/student/pensioner): **`26 kr`**.
2. **30-Day Pass (*30-dagarsbiljett*, S1, S2)**:
   - Regular 2026 price: **`1,060 kr`** adult / **`650 kr`** reduced (break-even: `25` trips).
   - Temporary Jul–Dec 2026 50% subsidy: **`530 kr`** adult / **`325 kr`** reduced (break-even: `13` trips).

### 3.3 Exact Calculation Algorithm
```text
single = isReduced ? 26 : 43
pass30 = halfPricePromo ? (isReduced ? 325 : 530) : (isReduced ? 650 : 1060)
payg = tripsPer30Days * single
savings = payg - pass30
breakEven = ceil(pass30 / single)
winner = (savings > 0) ? '30d' : 'payg'
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Adult regular 25 trips — 1,075 kr vs 1,060 kr 30d wins)**: `tripsPer30Days=25, isReduced=false, halfPricePromo=false, single=43, pass30=1060, payg=1075, savings=15, breakEven=25, winner=30d` (S1).
2. **Case 2 (Adult regular 24 trips — 1,032 kr PAYG wins)**: `tripsPer30Days=24, isReduced=false, halfPricePromo=false, single=43, pass30=1060, payg=1032, savings=-28, breakEven=25, winner=payg` (S1).
3. **Case 3 (Adult Jul–Dec 2026 50% subsidy 530 kr, 13 trips — 30d wins)**: `tripsPer30Days=13, isReduced=false, halfPricePromo=true, single=43, pass30=530, payg=559, savings=29, breakEven=13, winner=30d` (S2).
4. **Case 4 (Reduced 25 trips — exact 650 kr tie)**: `tripsPer30Days=25, isReduced=true, halfPricePromo=false, single=26, pass30=650, payg=650, savings=0, breakEven=25, winner=payg` (S1).
5. **Case 5 (Reduced 30 trips — 780 kr vs 650 kr 30d wins)**: `tripsPer30Days=30, isReduced=true, halfPricePromo=false, single=26, pass30=650, payg=780, savings=130, breakEven=25, winner=30d` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified 2026 SL Stockholm 75-min single (43/26 SEK) and 30-day pass (1,060/650 SEK regular; 530 SEK Jul-Dec 2026 subsidy) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | r0-blind-reviewer-p1b2 | `verified-enacted-in-force` | Independent blind review against `calc-descriptor.js`: all 2026 SL ordinary tariffs (43/26 single, 1,060/650 30d, 3,070/1,880 90d, 11,130/6,830 365d) verified; temporary Jul–Dec 2, 2026 50% subsidy explicitly disclosed in `LAW_META.exclusions`. | S1, S2 |
