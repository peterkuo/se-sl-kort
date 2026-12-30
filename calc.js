'use strict';

// Single-source-of-truth adapter delegating all Stockholm SL (Storstockholms Lokaltrafik)
// Single Ticket (Enkelbiljett) vs 30-Day vs 90-Day vs Annual Pass (Årsbiljett)
// exact whole-SEK BigInt calculations to calculator-kit + descriptor.
const SeSlKortCalc = (() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
const DESCRIPTOR = isNodeCjs
  ? require('./calc-descriptor.js')
  : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

if (!CK || !DESCRIPTOR) {
  throw new Error('CalculatorKit runtime and CalculatorDescriptor must be loaded before calc.js');
}

const kitEngine = CK.createCalculatorEngine(DESCRIPTOR);
const SL_PARAMS = DESCRIPTOR.params.sl2026;
const ACTIVE_RULESET = DESCRIPTOR.ruleSets[0];

const LAW_META = Object.freeze({
  region: 'SE',
  jurisdiction: DESCRIPTOR.LAW_META.jurisdiction,
  taxYear: Number(DESCRIPTOR.LAW_META.taxYear),
  effectiveFrom: DESCRIPTOR.LAW_META.effectiveFrom,
  effectiveTo: DESCRIPTOR.LAW_META.effectiveTo,
  reviewDue: DESCRIPTOR.LAW_META.reviewDue,
  timeZone: DESCRIPTOR.LAW_META.timeZone,
  authority: DESCRIPTOR.LAW_META.authority,
  officialUrl: DESCRIPTOR.LAW_META.officialUrl
});

function isLawReviewDue(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: LAW_META.timeZone || 'Europe/Stockholm',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now).map(p => [p.type, p.value])
  );
  const localDay = Number(`${parts.year}${parts.month}${parts.day}`);
  return localDay >= Number(LAW_META.reviewDue.replaceAll('-', ''));
}

const FARE_TIERS = Object.freeze(['adult', 'reduced']);
const MIN_ACTIVE_MONTHS = Number(SL_PARAMS.minActiveMonths);
const MAX_ACTIVE_MONTHS = Number(SL_PARAMS.maxActiveMonths);
const MAX_WEEKDAY_DAYS = Number(SL_PARAMS.maxWeekdayDays);
const MAX_WEEKEND_DAYS = Number(SL_PARAMS.maxWeekendDays);
const MAX_EXTRA_TRIPS = Number(SL_PARAMS.maxExtraTrips);

const SL_TARIFFS = Object.freeze(
  Object.fromEntries(
    Object.entries(SL_PARAMS.tariffs).map(([k, v]) => [
      k,
      Object.freeze({
        singleSek: Number(v.singleSek),
        pass30Sek: Number(v.pass30Sek),
        pass90Sek: Number(v.pass90Sek),
        pass365Sek: Number(v.pass365Sek)
      })
    ])
  )
);

const DEFAULT_STATE = Object.freeze({
  fareTier: 'adult',
  activeMonths: 11,
  weekdayDays: 4,
  weekendDays: 1,
  extraTripsPerMonth: 2
});

const SCENARIO_PRESETS = Object.freeze({
  occasional: Object.freeze({ fareTier: 'adult', activeMonths: 11, weekdayDays: 2, weekendDays: 0, extraTripsPerMonth: 2 }),
  hybrid10m: Object.freeze({ fareTier: 'adult', activeMonths: 10, weekdayDays: 4, weekendDays: 0, extraTripsPerMonth: 2 }),
  student9m: Object.freeze({ fareTier: 'reduced', activeMonths: 9, weekdayDays: 4, weekendDays: 1, extraTripsPerMonth: 2 }),
  fulltime: Object.freeze({ fareTier: 'adult', activeMonths: 11, weekdayDays: 4, weekendDays: 1, extraTripsPerMonth: 2 })
});

// Sign-after-rounding whole-SEK formatter: -0.4 prints "0 kr", -1 prints "−1 kr".
function fmtSek(n, lang = 'sv') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num));
  const neg = num < 0 && roundedMag > 0 ? '−' : '';
  const formatted = new Intl.NumberFormat(lang === 'sv' ? 'sv-SE' : 'en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(roundedMag);
  return lang === 'sv' ? `${neg}${formatted}\u00A0kr` : `${neg}SEK\u00A0${formatted}`;
}

function fmtSignedSek(n, lang = 'sv') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num));
  const sign = roundedMag === 0 ? '' : (num > 0 ? '+' : '−');
  const formatted = new Intl.NumberFormat(lang === 'sv' ? 'sv-SE' : 'en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(roundedMag);
  return lang === 'sv' ? `${sign}${formatted}\u00A0kr` : `${sign}SEK\u00A0${formatted}`;
}

// Strict whole-integer parser for months/days/trips: rejects empty, negatives, decimals, grouping, or out-of-range.
function parseWholeIntStrict(raw, { min = 0, max = 100 } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') || trimmed.includes('.') || /\s/.test(trimmed)) {
    return { ok: false, status: 'invalid', reason: 'fractional-or-grouped', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 0,
    decimal: ',',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function clampInt(val, min, max, fallback) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function normalizeStateRuntime(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const fareTier = FARE_TIERS.includes(obj.fareTier) ? obj.fareTier : DEFAULT_STATE.fareTier;
  const activeMonths = clampInt(obj.activeMonths, MIN_ACTIVE_MONTHS, MAX_ACTIVE_MONTHS, DEFAULT_STATE.activeMonths);
  const weekdayDays = clampInt(obj.weekdayDays, 0, MAX_WEEKDAY_DAYS, DEFAULT_STATE.weekdayDays);
  const weekendDays = clampInt(obj.weekendDays, 0, MAX_WEEKEND_DAYS, DEFAULT_STATE.weekendDays);
  const extraTripsPerMonth = clampInt(obj.extraTripsPerMonth, 0, MAX_EXTRA_TRIPS, DEFAULT_STATE.extraTripsPerMonth);
  return { fareTier, activeMonths, weekdayDays, weekendDays, extraTripsPerMonth };
}

function encodeScenarioHash(cleanState) {
  const s = normalizeStateRuntime(cleanState);
  const p = new URLSearchParams({
    ft: s.fareTier,
    am: String(s.activeMonths),
    wd: String(s.weekdayDays),
    we: String(s.weekendDays),
    ex: String(s.extraTripsPerMonth)
  });
  return '#' + p.toString();
}

function parseScenarioHash(hashStr) {
  if (typeof hashStr !== 'string' || hashStr.length < 2) return null;
  try {
    const raw = hashStr.startsWith('#') ? hashStr.slice(1) : hashStr;
    const p = new URLSearchParams(raw);
    if (!p.has('ft') && !p.has('am') && !p.has('wd')) return null;

    const ft = p.get('ft') ?? DEFAULT_STATE.fareTier;
    if (!FARE_TIERS.includes(ft)) return null;

    const parseBounded = (key, min, max, fallback) => {
      if (!p.has(key)) return fallback;
      const v = p.get(key);
      if (!/^\d+$/.test(v)) return null;
      const n = Number(v);
      if (!Number.isSafeInteger(n) || n < min || n > max) return null;
      return n;
    };

    const am = parseBounded('am', MIN_ACTIVE_MONTHS, MAX_ACTIVE_MONTHS, DEFAULT_STATE.activeMonths);
    const wd = parseBounded('wd', 0, MAX_WEEKDAY_DAYS, DEFAULT_STATE.weekdayDays);
    const we = parseBounded('we', 0, MAX_WEEKEND_DAYS, DEFAULT_STATE.weekendDays);
    const ex = parseBounded('ex', 0, MAX_EXTRA_TRIPS, DEFAULT_STATE.extraTripsPerMonth);
    if ([am, wd, we, ex].some(x => x === null)) return null;

    return normalizeStateRuntime({ fareTier: ft, activeMonths: am, weekdayDays: wd, weekendDays: we, extraTripsPerMonth: ex });
  } catch {
    return null;
  }
}

const RUNTIME_FIELD_SPECS = Object.freeze([
  { stateKey: 'activeMonths', domId: 'activeMonthsInput', min: MIN_ACTIVE_MONTHS, max: MAX_ACTIVE_MONTHS },
  { stateKey: 'weekdayDays', domId: 'weekdayDaysInput', min: 0, max: MAX_WEEKDAY_DAYS },
  { stateKey: 'weekendDays', domId: 'weekendDaysInput', min: 0, max: MAX_WEEKEND_DAYS },
  { stateKey: 'extraTripsPerMonth', domId: 'extraTripsInput', min: 0, max: MAX_EXTRA_TRIPS }
]);

function projectSnapshotToResult(cleanState, snapshot, dateCtx) {
  const out = snapshot.outputs;
  const intOut = k => CK.toSafeIntegerOrThrow(out[k]);
  return {
    ok: true,
    status: 'ok',
    actionsAllowed: true,
    state: cleanState,
    snapshot,
    dateCtx,
    singleFareSek: intOut('singleFareSek'),
    pass30FareSek: intOut('pass30FareSek'),
    pass90FareSek: intOut('pass90FareSek'),
    pass365FareSek: intOut('pass365FareSek'),
    weeklyCommuteDays: intOut('weeklyCommuteDays'),
    commuteTripsPer30d: intOut('commuteTripsPer30d'),
    totalTripsPerActiveMonth: intOut('totalTripsPerActiveMonth'),
    totalAnnualTrips: intOut('totalAnnualTrips'),
    singleTotalSek: intOut('singleTotalSek'),
    pass30Count: intOut('pass30Count'),
    pass30TotalSek: intOut('pass30TotalSek'),
    pass90Count: intOut('pass90Count'),
    pass90TotalSek: intOut('pass90TotalSek'),
    pass365TotalSek: intOut('pass365TotalSek'),
    cheapestOptionCode: intOut('cheapestOptionCode'),
    bestCostSek: intOut('bestCostSek'),
    secondBestCostSek: intOut('secondBestCostSek'),
    savingsVsNextBestSek: intOut('savingsVsNextBestSek'),
    savingsVsSingleSek: intOut('savingsVsSingleSek'),
    effectiveMonthlyCostSek: intOut('effectiveMonthlyCostSek'),
    breakEvenSingleVs30dTrips: intOut('breakEvenSingleVs30dTrips'),
    breakEvenSingleVsAnnualTrips: intOut('breakEvenSingleVsAnnualTrips')
  };
}

function evaluateRuntimeWithDrafts(state = DEFAULT_STATE, drafts = {}, options = {}) {
  const now = options.now instanceof Date ? options.now : new Date();
  const dateCtx = CK.resolveUiEvaluationDate(DESCRIPTOR, options.evaluationDate, now);
  if (dateCtx.status === 'notApplicable') {
    return {
      ok: false,
      status: 'notApplicable',
      errorDomId: null,
      errorKind: 'date',
      reason: dateCtx.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }

  const fareTier = FARE_TIERS.includes(state.fareTier) ? state.fareTier : DEFAULT_STATE.fareTier;
  const cleanRuntime = { ...normalizeStateRuntime(state), fareTier };

  for (const fSpec of RUNTIME_FIELD_SPECS) {
    if (Object.hasOwn(drafts, fSpec.stateKey)) {
      const rawDraft = drafts[fSpec.stateKey] === '__BAD_INPUT__' ? '' : String(drafts[fSpec.stateKey]);
      const parsed = parseWholeIntStrict(rawDraft, { min: fSpec.min, max: fSpec.max });
      if (!parsed.ok) {
        return {
          ok: false,
          status: parsed.status,
          errorDomId: fSpec.domId,
          errorKind: 'int',
          reason: parsed.reason,
          actionsAllowed: false,
          snapshot: null,
          dateCtx
        };
      }
      cleanRuntime[fSpec.stateKey] = parsed.value;
    }
  }

  const engineInputs = {
    fareTier: cleanRuntime.fareTier,
    activeMonths: String(cleanRuntime.activeMonths),
    weekdayDays: String(cleanRuntime.weekdayDays),
    weekendDays: String(cleanRuntime.weekendDays),
    extraTripsPerMonth: String(cleanRuntime.extraTripsPerMonth)
  };

  const evalRes = kitEngine.evaluate(engineInputs, {
    evaluationDate: dateCtx.evaluationDate,
    now
  });
  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    return {
      ok: false,
      status: evalRes.status,
      errorDomId: null,
      errorKind: 'engine',
      reason: evalRes.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }
  return projectSnapshotToResult(cleanRuntime, evalRes.snapshot, dateCtx);
}

function computeSlKort(input = {}, options = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const fareTier = src.fareTier !== undefined ? src.fareTier : DEFAULT_STATE.fareTier;
  if (!FARE_TIERS.includes(fareTier)) {
    return { ok: false, status: 'invalid', errorField: 'fareTier', actionsAllowed: false, snapshot: null };
  }

  const runtimePatch = { ...DEFAULT_STATE, fareTier };
  for (const fSpec of RUNTIME_FIELD_SPECS) {
    const rawVal = src[fSpec.stateKey];
    if (rawVal === undefined) continue;
    if (typeof rawVal === 'string') {
      const parsed = parseWholeIntStrict(rawVal, { min: fSpec.min, max: fSpec.max });
      if (!parsed.ok) {
        return { ok: false, status: parsed.status, errorField: fSpec.stateKey, reason: parsed.reason, actionsAllowed: false, snapshot: null };
      }
      runtimePatch[fSpec.stateKey] = parsed.value;
    } else if (typeof rawVal === 'number') {
      if (!Number.isSafeInteger(rawVal) || rawVal < fSpec.min || rawVal > fSpec.max) {
        return { ok: false, status: 'outOfRange', errorField: fSpec.stateKey, actionsAllowed: false, snapshot: null };
      }
      runtimePatch[fSpec.stateKey] = rawVal;
    } else {
      return { ok: false, status: 'invalid', errorField: fSpec.stateKey, actionsAllowed: false, snapshot: null };
    }
  }

  const hasExplicitDateOrClock = src.evaluationDate !== undefined || options.evaluationDate !== undefined || options.now !== undefined;
  return evaluateRuntimeWithDrafts(runtimePatch, {}, {
    evaluationDate: src.evaluationDate ?? options.evaluationDate ?? (hasExplicitDateOrClock ? undefined : ACTIVE_RULESET.from),
    now: options.now
  });
}

return Object.freeze({
  LAW_META,
  isLawReviewDue,
  FARE_TIERS,
  MIN_ACTIVE_MONTHS,
  MAX_ACTIVE_MONTHS,
  MAX_WEEKDAY_DAYS,
  MAX_WEEKEND_DAYS,
  MAX_EXTRA_TRIPS,
  SL_TARIFFS,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtSek,
  fmtSignedSek,
  parseWholeIntStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts,
  computeSlKort
});
})();

if (typeof module !== 'undefined') {
  module.exports = SeSlKortCalc;
}
