# SL-kort Kalkylator (`se-sl-kort`)

> **Stockholm SL Commuter Pass vs. Single Ticket Calculator (`SE-AB`, `v003 · Beta`)**  
> 100% client-side, offline-first whole-SEK (`BigInt`) comparison of SL **Enkelbiljett (75 min)**, **30-dagarsbiljett**, **90-dagarsbiljett**, and **Årsbiljett (365 days)** across Stockholm County.

## Official SL Fares (Effective `2025-01-08`, Ordinary Fares Unchanged in `2026` & `2027`)

| Ticket Type | Adult (`Vuxen`) | Reduced (`Rabatterat`) |
| --- | ---: | ---: |
| **Enkelbiljett (75 min)** | 43 kr | 26 kr |
| **30-dagarsbiljett** | 1 060 kr | 650 kr |
| **90-dagarsbiljett** | 3 070 kr | 1 880 kr |
| **Årsbiljett (365 dagar)** | 11 130 kr | 6 830 kr |

### Reduced (`Rabatterat`) Eligibility
- **Youth** under 20 years old.
- **Pensioners** age 65+ (or with official pension certificate).
- **Under 65 with disability/sickness benefits**: recipients of **sjukersättning** or **aktivitetsersättning** (or equivalent Försäkringskassan benefit certificate) — [SL Förmånstagare & förtidspensionärer](https://sl.se/biljetter/sortiment-och-regler/rabatter/formanstagare-och-fortidspensionarer).
- **Students age 20+**: studying at least **75% study pace** for a full term in CSN-eligible education with a valid **Mecenat** or **STUK** card bearing the **SL logo** — [SL Studenter över 20 år](https://sl.se/biljetter/sortiment-och-regler/rabatter/studenter-over-20-ar).

### Break-Even, Coverage & Methodology
- **30-Day Break-Even**: The 30-day pass beats single tickets from **25 trips / 30 days** for Adult (`25 × 43 = 1 075 > 1 060`) and from **26 trips / 30 days** for Reduced (exact tie at 25 trips: `25 × 26 = 650 == 650`).
- **Single-Step Annual Trip Rounding**: Annual commute trips are computed in a single `HALF_UP` rounding step over `activeMonths × 30` active days (`round((weekdayDays + weekendDays) × 2 × activeMonths × 30 / 7) + activeMonths × extraTripsPerMonth`) to prevent cumulative monthly rounding drift.
- **360 vs. 365 Days Coverage**: Note that `12 × 30-day` and `4 × 90-day` passes cover **360 days**, whereas **Årsbiljett** covers **365 days** (+5 extra days of coverage).
- **90-Day Consecutive Months Assumption**: `ceil(activeMonths / 3)` assumes **consecutive** active commuting months; scattered non-consecutive months may require additional 90-day passes.
- **Disclosures & Exclusions**: Excludes visitor short-term passes (24h 180 kr / 72h 360 kr / 7-day 470 kr adult), physical green SL card fee (50 kr), Arlanda C passage supplement (157 kr through 6 Jan 2027; 162 kr from 7 Jan 2027 for 18+, 0 kr under 18), UL/SL combined passes (increased 7 Jan 2027), spring-term student ticket (2 000 kr, 11 Jan–13 Jun 2027), expired temporary 2026 state 30-day subsidy (ended 2 Dec 2026), and Skatteverket commuter tax deduction (threshold 15 000 kr from income year 2026 onward, above the 11 130 kr adult annual pass).
- **Official Sources**: [SL Biljetter & sortiment](https://sl.se/biljetter/sortiment-och-regler/), [SL Studenter 20+](https://sl.se/biljetter/sortiment-och-regler/rabatter/studenter-over-20-ar), [SL Förmånstagare](https://sl.se/biljetter/sortiment-och-regler/rabatter/formanstagare-och-fortidspensionarer).
- **Privacy**: Default-deny Share (`privacy.share: "none"`) with opt-in scenario sharing (`#shareIncludeScenarioBtn`), zero telemetry or server calls.

## Local Development & Verification

```powershell
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/test-profile.mjs . --require-confirmed
node ../webapp-kit/tools/upgrade-fleet.mjs --apps se-sl-kort --rebuild-offline --verify --smoke
```

Licensed under the MIT License (`LICENSE`). Built by TaiOne.
