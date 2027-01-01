# LAW-SPEC: Sweden Stockholm SL Commuter Pass vs. Single Tickets (`se-sl-kort`)

## 1. Metadata & Effective Window
- **App Slug**: `se-sl-kort`
- **Jurisdiction**: Sweden — Stockholm County (`SE-AB`)
- **Statute / Scheme**: Storstockholms Lokaltrafik (SL / Trafikförvaltningen, Region Stockholm) Ordinary Tariff (effective `2025-01-08`, ordinary fares frozen / unchanged for `2026` and `2027` per Region Stockholm budget decision)
- **Active Law Window**: `2025-01-08` to `2027-12-31` (`ruleSet`: `se-sl-2025-2027`, `toExclusive`: `2028-01-01`)
- **Review Due (`reviewDue`)**: `2028-01-01`
- **Currency & Rounding**: Whole Swedish kronor (`SEK` / `kr`, `BigInt`, 0 decimal digits); trip/monthly averages use `HALF_UP`; pass counts (`pass90Count`) and break-even trip thresholds use `CEIL`.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Storstockholms Lokaltrafik (SL / Region Stockholm) | Biljetter — sortiment och regler (ordinary fares effective 2025-01-08, unchanged in 2026 and 2027: Single 43/26 kr, 30d 1 060/650 kr, 90d 3 070/1 880 kr, Annual 365d 11 130/6 830 kr) | https://sl.se/biljetter/sortiment-och-regler/ |
| S2 | Storstockholms Lokaltrafik (SL) | Rabatter — Studenter över 20 år (≥75% study pace, full term, CSN-eligible, Mecenat/STUK card with SL logo) | https://sl.se/biljetter/sortiment-och-regler/rabatter/studenter-over-20-ar |
| S3 | Storstockholms Lokaltrafik (SL) | Rabatter — Förmånstagare och förtidspensionärer (under 65 with sjukersättning / aktivitetsersättning via Försäkringskassan certificate) | https://sl.se/biljetter/sortiment-och-regler/rabatter/formanstagare-och-fortidspensionarer |
| S4 | Skatteverket (Swedish Tax Agency) | Avdrag för resor till och från arbetet (commuter deduction threshold raised from 11 000 kr in 2025 to 15 000 kr from income year 2026 onward) | https://www.skatteverket.se/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `fareTier` | enum | `adult` \| `reduced` | `adult` | Ordinary SL fare tier (*Vuxen* vs. *Rabatterat*). |
| `activeMonths` | integer | `1..12` | `11` | Active commuting months per 12-month year; strict whole integer (no decimals, grouping, or negatives). |
| `weekdayDays` | integer | `0..5` | `4` | Active weekday commuting days per active week (`weekdayDays + weekendDays <= 7` enforced structurally). |
| `weekendDays` | integer | `0..2` | `1` | Active weekend commuting days per active week (`weekdayDays + weekendDays <= 7` enforced structurally). |
| `extraTripsPerMonth` | integer | `0..40` | `2` | Additional paid 75-minute single trips per active month beyond regular round-trip commutes. |

### 3.2 Core Statutory Constants (SL Stockholm Ordinary Tariff, 2025-01-08 – 2027-12-31)
| Ticket Type | Adult (`adult`) | Reduced (`reduced`) | Validity / Notes |
|---|---:|---:|---|
| **Enkelbiljett (75 min)** | **43 kr** | **26 kr** | Single 75-minute ticket across Stockholm County (S1). |
| **30-dagarsbiljett** | **1 060 kr** | **650 kr** | 30 consecutive days; 12 × 30d covers 360 days (S1). |
| **90-dagarsbiljett** | **3 070 kr** | **1 880 kr** | 90 consecutive days; 4 × 90d covers 360 days (S1). |
| **Årsbiljett (365 dagar)** | **11 130 kr** | **6 830 kr** | 365 consecutive days (+5 days vs 12×30d / 4×90d) (S1). |

- **Reduced (*Rabatterat*) Eligibility (S1, S2, S3)**: Youth under 20; pensioners 65+ (or pension certificate); under-65 recipients of *sjukersättning* or *aktivitetsersättning* with Försäkringskassan certificate; students 20+ studying ≥75% for a full term in CSN-eligible education with a valid Mecenat/STUK card bearing the SL logo.
- **Explicit Exclusions (Disclosed in UI & `LAW_META.exclusions`)**:
  - Short-term visitor passes (24h 180 kr / 110 kr reduced, 72h 360 kr, 7-day 470 kr adult).
  - Physical green SL card fee (50 kr).
  - Arlanda C passage supplement (157 kr through 2027-01-06; **162 kr** effective **2027-01-07** for age 18+, 0 kr under 18).
  - Combined UL/SL period tickets (increased effective 2027-01-07; e.g. UL/SL 30-day 2 120 kr adult / 1 440 kr reduced).
  - Spring-term student ticket in SL app (2 000 kr for adult students 20+, valid 11 Jan – 13 Jun 2027).
  - Expired temporary state 50% 30-day subsidy (530 kr / 325 kr, 1 Jul – 2 Dec 2026).
  - Skatteverket commuter tax deduction (threshold 15 000 kr from income year 2026 onward, exceeding the 11 130 kr adult annual pass, S4).

### 3.3 Exact Calculation Algorithm
```text
(single, pass30, pass90, pass365) = SL_TARIFFS[fareTier]
weeklyCommuteDays         = weekdayDays + weekendDays
weeklyCommuteTrips        = weeklyCommuteDays * 2
commuteTripsPer30d        = round_half_up(weeklyCommuteTrips * 30 / 7)
totalTripsPerActiveMonth  = commuteTripsPer30d + extraTripsPerMonth

# Single-step annual rounding prevents cumulative monthly rounding drift:
activeDaysTotal           = activeMonths * 30
annualCommuteTrips        = round_half_up(weeklyCommuteTrips * activeDaysTotal / 7)
annualExtraTrips          = extraTripsPerMonth * activeMonths
totalAnnualTrips          = annualCommuteTrips + annualExtraTrips

singleTotalSek            = totalAnnualTrips * single
pass30Count               = activeMonths
pass30TotalSek            = pass30Count * pass30
pass90Count               = ceil(activeMonths / 3)      # assumes consecutive active months
pass90TotalSek            = pass90Count * pass90
pass365TotalSek           = pass365

bestCostSek               = min(singleTotalSek, pass30TotalSek, pass90TotalSek, pass365TotalSek)
# Tie-break order (most flexible / lowest upfront commitment first): 0=Single, 1=30d, 2=90d, 3=Annual
cheapestOptionCode        = 0 if singleTotalSek == bestCostSek
                            else 1 if pass30TotalSek == bestCostSek
                            else 2 if pass90TotalSek == bestCostSek
                            else 3
secondBestCostSek         = min of the 3 non-winning option totals
savingsVsNextBestSek      = secondBestCostSek - bestCostSek
savingsVsSingleSek        = singleTotalSek - bestCostSek
effectiveMonthlyCostSek   = round_half_up(bestCostSek / 12)
breakEvenSingleVs30dTrips = ceil(pass30 / single)        # 25 (adult), 25 (reduced tie)
breakEvenSingleVsAnnualTrips = ceil(pass365 / single)    # 259 (adult), 263 (reduced)
```

## 4. Independent Ground-Truth Spot Checks (6 Cases)
1. **Case 1 (Default Full-Time Adult 11m — Annual Wins, `SE-SL-01`)**: `fareTier=adult, activeMonths=11, weekdayDays=4, weekendDays=1, extraTripsPerMonth=2` → `weeklyCommuteTrips=10`, `annualCommuteTrips=round_half_up(10*330/7)=471`, `totalAnnualTrips=471+22=493`, `singleTotalSek=21199`, `pass30TotalSek=11*1060=11660`, `pass90TotalSek=4*3070=12280`, `pass365TotalSek=11130` → `cheapestOptionCode=3` (Annual), `bestCostSek=11130`, `savingsVsNextBestSek=530`, `effectiveMonthlyCostSek=928` (S1).
2. **Case 2 (Occasional Adult 2d/wk 11m — Single Wins, `SE-SL-02`)**: `fareTier=adult, activeMonths=11, weekdayDays=2, weekendDays=0, extraTripsPerMonth=2` → `annualCommuteTrips=round_half_up(4*330/7)=189`, `totalAnnualTrips=189+22=211`, `singleTotalSek=211*43=9073` vs `pass365TotalSek=11130` → `cheapestOptionCode=0` (Single), `bestCostSek=9073`, `savingsVsNextBestSek=2057`, `effectiveMonthlyCostSek=756` (S1).
3. **Case 3 (Hybrid Adult 10m — 30-Day Wins, `SE-SL-03`)**: `fareTier=adult, activeMonths=10, weekdayDays=4, weekendDays=0, extraTripsPerMonth=2` → `totalAnnualTrips=round_half_up(8*300/7)+20=343+20=363`, `singleTotalSek=15609`, `pass30TotalSek=10*1060=10600`, `pass90TotalSek=4*3070=12280`, `pass365TotalSek=11130` → `cheapestOptionCode=1` (30-Day), `bestCostSek=10600`, `savingsVsNextBestSek=530`, `effectiveMonthlyCostSek=883` (S1).
4. **Case 4 (Student Reduced 9m — 90-Day Wins, `SE-SL-04`)**: `fareTier=reduced, activeMonths=9, weekdayDays=4, weekendDays=1, extraTripsPerMonth=2` → `totalAnnualTrips=round_half_up(10*270/7)+18=386+18=404`, `singleTotalSek=10504`, `pass30TotalSek=9*650=5850`, `pass90TotalSek=3*1880=5640`, `pass365TotalSek=6830` → `cheapestOptionCode=2` (90-Day), `bestCostSek=5640`, `savingsVsNextBestSek=210`, `effectiveMonthlyCostSek=470` (S1, S2).
5. **Case 5 (Reduced 1m 25 Trips — Exact 650 kr Tie, `SE-SL-10`)**: `fareTier=reduced, activeMonths=1, weekdayDays=0, weekendDays=0, extraTripsPerMonth=25` → `singleTotalSek=25*26=650`, `pass30TotalSek=650` → `cheapestOptionCode=0` (Single tie-break), `bestCostSek=650`, `savingsVsNextBestSek=0` (S1).
6. **Case 6 (Single-Step Annual Rounding Guard, `SE-SL-16`)**: `fareTier=reduced, activeMonths=12, weekdayDays=1, weekendDays=0, extraTripsPerMonth=13` → `annualCommuteTrips=round_half_up(2*360/7)=103`, `totalAnnualTrips=103+156=259`, `singleTotalSek=259*26=6734` vs `pass365TotalSek=6830` → `cheapestOptionCode=0` (Single), `savingsVsNextBestSek=96` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Initial 2026 SL Stockholm tariff backfill (later superseded by full 4-ticket 2027 schema alignment). | S1, S2 |
| 2026-12-31 | r0-blind-reviewer-p1b2 | `verified-enacted-in-force` | Independent blind review against `calc-descriptor.js`: all 2026 SL ordinary tariffs (43/26 single, 1,060/650 30d, 3,070/1,880 90d, 11,130/6,830 365d) verified; expired 2026 subsidy disclosed in `LAW_META.exclusions`. | S1, S2, S3 |
| 2027-01-01 | antigravity-maint-0101 | `verified-enacted-in-force` | Verified SL 2027 ordinary fares unchanged (Region Stockholm budget freeze: 43/26, 1 060/650, 3 070/1 880, 11 130/6 830 kr); aligned LAW-SPEC schema & 6 hand-calculated spot checks 1:1 with runtime (`descriptor.json` / 16 oracles); extended active window to `2027-12-31` (`reviewDue: 2028-01-01`); disclosed 2027-01-07 Arlanda (162 kr) & UL/SL updates. | S1, S2, S3, S4 |
