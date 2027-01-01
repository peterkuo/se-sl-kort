'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "se-sl-kort",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "E",
    "F"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "SE",
    "jurisdiction": "SE-AB",
    "taxYear": 2027,
    "effectiveFrom": "2025-01-08",
    "effectiveTo": "2027-12-31",
    "reviewDue": "2028-01-01",
    "authority": "SL (Storstockholms Lokaltrafik / Trafikförvaltningen, Region Stockholm)",
    "officialUrl": "https://sl.se/biljetter/sortiment-och-regler/",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Stockholm",
    "sources": [
      "SL (Storstockholms Lokaltrafik / Region Stockholm) ordinarie biljettpriser gällande från 2025-01-08 (oförändrade ordinarie priser 2026 och 2027): Enkelbiljett 75 min 43 kr (vuxen) / 26 kr (rabatterat), 30-dagarsbiljett 1 060 kr / 650 kr, 90-dagarsbiljett 3 070 kr / 1 880 kr, Årsbiljett 365 dagar 11 130 kr / 6 830 kr (https://sl.se/biljetter/sortiment-och-regler/).",
      "SL rabatterat pris gäller för ungdomar under 20 år, pensionärer (65+ eller pensionärsintyg), förmånstagare under 65 år med sjukersättning eller aktivitetsersättning (Försäkringskassans intyg: https://sl.se/biljetter/sortiment-och-regler/rabatter/formanstagare-och-fortidspensionarer) samt studenter 20+ som studerar minst 75 % på hel termin vid CSN-berättigad utbildning med giltigt Mecenat- eller STUK-kort med SL-logotyp (https://sl.se/biljetter/sortiment-och-regler/rabatter/studenter-over-20-ar).",
      "Skatteverket (skatteverket.se): Beloppsgränsen för avdrag för resor till och från arbetet höjdes från 11 000 kr (inkomstår 2025) till 15 000 kr från och med inkomstår 2026 — ett SL årskort vuxen (11 130 kr) ensamt når därför inte upp till avdragsgränsen."
    ],
    "exclusions": [
      "Jämför SL:s ordinarie enkelbiljett, 30-dagars-, 90-dagars- och årsbiljett inom Stockholms län. Exkluderar korttidsbiljetter (24 h 180 kr, 72 h 360 kr, 7 dagar 470 kr vuxen), grönt SL-kort (50 kr), Arlandapassage (157 kr t.o.m. 6 jan 2027, 162 kr fr.o.m. 7 jan 2027 för 18+, 0 kr under 18 år), kombinerade UL/SL-biljetter (höjs fr.o.m. 7 jan 2027), vårterminsbiljett för studenter 20+ (2 000 kr, 11 jan–13 jun 2027) samt den utgångna tillfälliga statliga 30-dagarssubventionen (1 juli–2 december 2026)."
    ],
    "assumptions": [
      "Alla belopp beräknas exakt i hela svenska kronor (SEK, BigInt, HALF_UP/CEIL). Varje pendlingsdag räknas som 2 enkelresor (tur och retur). Årsresor beräknas i ett enda avrundningssteg över aktiva dagar (aktiva månader × 30): round_half_up(veckoresor × aktiva månader × 30 / 7) + aktiva månader × extra resor. Observera att 12 × 30-dagars- och 4 × 90-dagarsbiljetter täcker 360 dagar medan årsbiljetten täcker 365 dagar (+5 dagar), samt att 90-dagarsberäkningen ceil(aktiva månader / 3) antar sammanhängande aktiva pendlingsmånader."
    ]
  },
  "ruleSets": [
    {
      "id": "se-sl-2025-2027",
      "from": "2025-01-08",
      "toExclusive": "2028-01-01",
      "paramsRef": "sl2026"
    }
  ],
  "format": {
    "currency": "SEK",
    "moneyDigits": 0,
    "decimal": ",",
    "group": " ",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "fareTier",
      "type": "enum",
      "options": [
        "adult",
        "reduced"
      ],
      "default": "adult",
      "privacy": "public",
      "required": true
    },
    {
      "id": "activeMonths",
      "type": "integer",
      "min": "1",
      "max": "12",
      "default": "11",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "weekdayDays",
      "type": "integer",
      "min": "0",
      "max": "5",
      "default": "4",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "weekendDays",
      "type": "integer",
      "min": "0",
      "max": "2",
      "default": "1",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "extraTripsPerMonth",
      "type": "integer",
      "min": "0",
      "max": "40",
      "default": "2",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "fulltime-11m",
      "kind": "synthetic",
      "values": {
        "fareTier": "adult",
        "activeMonths": "11",
        "weekdayDays": "4",
        "weekendDays": "1",
        "extraTripsPerMonth": "2"
      }
    },
    {
      "id": "occasional-2d",
      "kind": "synthetic",
      "values": {
        "fareTier": "adult",
        "activeMonths": "11",
        "weekdayDays": "2",
        "weekendDays": "0",
        "extraTripsPerMonth": "2"
      }
    },
    {
      "id": "hybrid-10m",
      "kind": "synthetic",
      "values": {
        "fareTier": "adult",
        "activeMonths": "10",
        "weekdayDays": "4",
        "weekendDays": "0",
        "extraTripsPerMonth": "2"
      }
    },
    {
      "id": "student-9m",
      "kind": "synthetic",
      "values": {
        "fareTier": "reduced",
        "activeMonths": "9",
        "weekdayDays": "4",
        "weekendDays": "1",
        "extraTripsPerMonth": "2"
      }
    }
  ],
  "params": {
    "sl2026": {
      "minActiveMonths": "1",
      "maxActiveMonths": "12",
      "maxWeekdayDays": "5",
      "maxWeekendDays": "2",
      "maxExtraTrips": "40",
      "tariffs": {
        "adult": {
          "singleSek": "43",
          "pass30Sek": "1060",
          "pass90Sek": "3070",
          "pass365Sek": "11130"
        },
        "reduced": {
          "singleSek": "26",
          "pass30Sek": "650",
          "pass90Sek": "1880",
          "pass365Sek": "6830"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedActiveMonths",
      "op": "round.clamp",
      "args": [
        "$in.activeMonths"
      ],
      "hardMin": "$p.minActiveMonths",
      "hardMax": "$p.maxActiveMonths",
      "errorField": "activeMonths"
    },
    {
      "id": "checkedWeekdayDays",
      "op": "round.clamp",
      "args": [
        "$in.weekdayDays"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxWeekdayDays",
      "errorField": "weekdayDays"
    },
    {
      "id": "checkedWeekendDays",
      "op": "round.clamp",
      "args": [
        "$in.weekendDays"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxWeekendDays",
      "errorField": "weekendDays"
    },
    {
      "id": "checkedExtraTrips",
      "op": "round.clamp",
      "args": [
        "$in.extraTripsPerMonth"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxExtraTrips",
      "errorField": "extraTripsPerMonth"
    },
    {
      "id": "singleFareSek",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "singleSek"
    },
    {
      "id": "pass30FareSek",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "pass30Sek"
    },
    {
      "id": "pass90FareSek",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "pass90Sek"
    },
    {
      "id": "pass365FareSek",
      "op": "lookup.exact",
      "args": [
        "$p.tariffs",
        "$in.fareTier"
      ],
      "field": "pass365Sek"
    },
    {
      "id": "weeklyCommuteDays",
      "op": "math.add",
      "args": [
        "$n.checkedWeekdayDays",
        "$n.checkedWeekendDays"
      ]
    },
    {
      "id": "weeklyCommuteTrips",
      "op": "math.mul",
      "args": [
        "$n.weeklyCommuteDays",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "commuteTripsPer30d",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklyCommuteTrips",
        {
          "int": "30"
        },
        {
          "int": "7"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalTripsPerActiveMonth",
      "op": "math.add",
      "args": [
        "$n.commuteTripsPer30d",
        "$n.checkedExtraTrips"
      ]
    },
    {
      "id": "activeDaysTotal",
      "op": "math.mul",
      "args": [
        "$n.checkedActiveMonths",
        {
          "int": "30"
        }
      ]
    },
    {
      "id": "annualCommuteTrips",
      "op": "math.mulDivRound",
      "args": [
        "$n.weeklyCommuteTrips",
        "$n.activeDaysTotal",
        {
          "int": "7"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualExtraTrips",
      "op": "math.mul",
      "args": [
        "$n.checkedExtraTrips",
        "$n.checkedActiveMonths"
      ]
    },
    {
      "id": "totalAnnualTrips",
      "op": "math.add",
      "args": [
        "$n.annualCommuteTrips",
        "$n.annualExtraTrips"
      ]
    },
    {
      "id": "singleTotalSek",
      "op": "math.mul",
      "args": [
        "$n.totalAnnualTrips",
        "$n.singleFareSek"
      ]
    },
    {
      "id": "pass30Count",
      "op": "math.add",
      "args": [
        "$n.checkedActiveMonths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "pass30TotalSek",
      "op": "math.mul",
      "args": [
        "$n.pass30Count",
        "$n.pass30FareSek"
      ]
    },
    {
      "id": "pass90Count",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedActiveMonths",
        {
          "int": "1"
        },
        {
          "int": "3"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "pass90TotalSek",
      "op": "math.mul",
      "args": [
        "$n.pass90Count",
        "$n.pass90FareSek"
      ]
    },
    {
      "id": "pass365TotalSek",
      "op": "math.add",
      "args": [
        "$n.pass365FareSek",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "minSingle30",
      "op": "math.min",
      "args": [
        "$n.singleTotalSek",
        "$n.pass30TotalSek"
      ]
    },
    {
      "id": "min90Annual",
      "op": "math.min",
      "args": [
        "$n.pass90TotalSek",
        "$n.pass365TotalSek"
      ]
    },
    {
      "id": "bestCostSek",
      "op": "math.min",
      "args": [
        "$n.minSingle30",
        "$n.min90Annual"
      ]
    },
    {
      "id": "singleIsBest",
      "op": "logic.eq",
      "args": [
        "$n.singleTotalSek",
        "$n.bestCostSek"
      ]
    },
    {
      "id": "pass30IsBest",
      "op": "logic.eq",
      "args": [
        "$n.pass30TotalSek",
        "$n.bestCostSek"
      ]
    },
    {
      "id": "pass90IsBest",
      "op": "logic.eq",
      "args": [
        "$n.pass90TotalSek",
        "$n.bestCostSek"
      ]
    },
    {
      "id": "code90OrAnnual",
      "op": "logic.if",
      "args": [
        "$n.pass90IsBest",
        {
          "int": "2"
        },
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "code30OrLonger",
      "op": "logic.if",
      "args": [
        "$n.pass30IsBest",
        {
          "int": "1"
        },
        "$n.code90OrAnnual"
      ]
    },
    {
      "id": "cheapestOptionCode",
      "op": "logic.if",
      "args": [
        "$n.singleIsBest",
        {
          "int": "0"
        },
        "$n.code30OrLonger"
      ]
    },
    {
      "id": "minWithoutSingle",
      "op": "math.min",
      "args": [
        "$n.pass30TotalSek",
        "$n.min90Annual"
      ]
    },
    {
      "id": "minWithoutPass30",
      "op": "math.min",
      "args": [
        "$n.singleTotalSek",
        "$n.min90Annual"
      ]
    },
    {
      "id": "minWithoutPass90",
      "op": "math.min",
      "args": [
        "$n.minSingle30",
        "$n.pass365TotalSek"
      ]
    },
    {
      "id": "minWithoutAnnual",
      "op": "math.min",
      "args": [
        "$n.minSingle30",
        "$n.pass90TotalSek"
      ]
    },
    {
      "id": "second90OrAnnual",
      "op": "logic.if",
      "args": [
        "$n.pass90IsBest",
        "$n.minWithoutPass90",
        "$n.minWithoutAnnual"
      ]
    },
    {
      "id": "second30OrLonger",
      "op": "logic.if",
      "args": [
        "$n.pass30IsBest",
        "$n.minWithoutPass30",
        "$n.second90OrAnnual"
      ]
    },
    {
      "id": "secondBestCostSek",
      "op": "logic.if",
      "args": [
        "$n.singleIsBest",
        "$n.minWithoutSingle",
        "$n.second30OrLonger"
      ]
    },
    {
      "id": "savingsVsNextBestSek",
      "op": "math.sub",
      "args": [
        "$n.secondBestCostSek",
        "$n.bestCostSek"
      ]
    },
    {
      "id": "savingsVsSingleSek",
      "op": "math.sub",
      "args": [
        "$n.singleTotalSek",
        "$n.bestCostSek"
      ]
    },
    {
      "id": "effectiveMonthlyCostSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.bestCostSek",
        {
          "int": "1"
        },
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "breakEvenSingleVs30dTrips",
      "op": "math.mulDivRound",
      "args": [
        "$n.pass30FareSek",
        {
          "int": "1"
        },
        "$n.singleFareSek"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "breakEvenSingleVsAnnualTrips",
      "op": "math.mulDivRound",
      "args": [
        "$n.pass365FareSek",
        {
          "int": "1"
        },
        "$n.singleFareSek"
      ],
      "rounding": "CEIL"
    }
  ],
  "outputs": [
    {
      "id": "singleFareSek",
      "ref": "$n.singleFareSek",
      "type": "money"
    },
    {
      "id": "pass30FareSek",
      "ref": "$n.pass30FareSek",
      "type": "money"
    },
    {
      "id": "pass90FareSek",
      "ref": "$n.pass90FareSek",
      "type": "money"
    },
    {
      "id": "pass365FareSek",
      "ref": "$n.pass365FareSek",
      "type": "money"
    },
    {
      "id": "weeklyCommuteDays",
      "ref": "$n.weeklyCommuteDays",
      "type": "integer"
    },
    {
      "id": "commuteTripsPer30d",
      "ref": "$n.commuteTripsPer30d",
      "type": "integer"
    },
    {
      "id": "totalTripsPerActiveMonth",
      "ref": "$n.totalTripsPerActiveMonth",
      "type": "integer"
    },
    {
      "id": "totalAnnualTrips",
      "ref": "$n.totalAnnualTrips",
      "type": "integer"
    },
    {
      "id": "singleTotalSek",
      "ref": "$n.singleTotalSek",
      "type": "money"
    },
    {
      "id": "pass30Count",
      "ref": "$n.pass30Count",
      "type": "integer"
    },
    {
      "id": "pass30TotalSek",
      "ref": "$n.pass30TotalSek",
      "type": "money"
    },
    {
      "id": "pass90Count",
      "ref": "$n.pass90Count",
      "type": "integer"
    },
    {
      "id": "pass90TotalSek",
      "ref": "$n.pass90TotalSek",
      "type": "money"
    },
    {
      "id": "pass365TotalSek",
      "ref": "$n.pass365TotalSek",
      "type": "money"
    },
    {
      "id": "cheapestOptionCode",
      "ref": "$n.cheapestOptionCode",
      "type": "integer"
    },
    {
      "id": "bestCostSek",
      "ref": "$n.bestCostSek",
      "type": "money"
    },
    {
      "id": "secondBestCostSek",
      "ref": "$n.secondBestCostSek",
      "type": "money"
    },
    {
      "id": "savingsVsNextBestSek",
      "ref": "$n.savingsVsNextBestSek",
      "type": "money"
    },
    {
      "id": "savingsVsSingleSek",
      "ref": "$n.savingsVsSingleSek",
      "type": "money"
    },
    {
      "id": "effectiveMonthlyCostSek",
      "ref": "$n.effectiveMonthlyCostSek",
      "type": "money"
    },
    {
      "id": "breakEvenSingleVs30dTrips",
      "ref": "$n.breakEvenSingleVs30dTrips",
      "type": "integer"
    },
    {
      "id": "breakEvenSingleVsAnnualTrips",
      "ref": "$n.breakEvenSingleVsAnnualTrips",
      "type": "integer"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "bestCostSek",
          "savingsVsNextBestSek",
          "effectiveMonthlyCostSek",
          "breakEvenSingleVs30dTrips"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "SE-SL-01-DEFAULT-FULLTIME-11M-ANNUAL-WINS",
      "SE-SL-02-OCCASIONAL-2WD-SINGLE-WINS",
      "SE-SL-03-HYBRID-10M-30DAY-WINS",
      "SE-SL-04-STUDENT-9M-90DAY-WINS",
      "SE-SL-05-ADULT-12M-FULL-YEAR-ANNUAL",
      "SE-SL-06-ADULT-3M-SEASONAL-90DAY",
      "SE-SL-07-ADULT-6M-HALF-YEAR-90DAY",
      "SE-SL-08-ADULT-1M-24TRIPS-SINGLE-BELOW-CLIFF",
      "SE-SL-09-ADULT-1M-25TRIPS-30DAY-AT-CLIFF",
      "SE-SL-10-REDUCED-1M-25TRIPS-EXACT-TIE",
      "SE-SL-11-REDUCED-1M-26TRIPS-30DAY-WINS",
      "SE-SL-12-ZERO-TRIPS-BOUNDARY",
      "SE-SL-13-REDUCED-11M-ANNUAL-WINS",
      "SE-SL-14-REDUCED-10M-30DAY-WINS",
      "SE-SL-15-MAX-BOUNDARY-12M-7DAYS-40EXTRA",
      "SE-SL-16-REDUCED-12M-1WD-13EXTRA-SINGLE-ROUNDING-GUARD"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
