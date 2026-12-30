'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const slCalcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof SeSlKortCalc !== 'undefined' ? SeSlKortCalc : null);

if (!slCalcMod) {
  throw new Error('SeSlKortCalc (calc.js) must be loaded before app.js');
}

const {
  isLawReviewDue,
  FARE_TIERS,
  MIN_ACTIVE_MONTHS,
  MAX_ACTIVE_MONTHS,
  MAX_WEEKDAY_DAYS,
  MAX_WEEKEND_DAYS,
  MAX_EXTRA_TRIPS,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtSek,
  parseWholeIntStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts
} = slCalcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266 Guardrail: include traceRuleVal and all derived outputs for atomic retraction on invalid draft.
  const DERIVED_OUTPUT_IDS = Object.freeze([
    'bestCostOut',
    'savingsInlineOut',
    'barSingleVal',
    'barPass30Val',
    'barPass90Val',
    'barAnnualVal',
    'tripsOut',
    'tripsSub',
    'monthlyOut',
    'breakEvenOut',
    'breakEvenSub',
    'savingsSingleOut',
    'savingsSingleSub',
    'traceRuleVal'
  ]);

  const stateSchema = CalculatorKit.createStrictStateSchema({
    fareTier: { type: 'enum', options: [...FARE_TIERS], default: DEFAULT_STATE.fareTier },
    activeMonths: { type: 'int', min: MIN_ACTIVE_MONTHS, max: MAX_ACTIVE_MONTHS, default: DEFAULT_STATE.activeMonths },
    weekdayDays: { type: 'int', min: 0, max: MAX_WEEKDAY_DAYS, default: DEFAULT_STATE.weekdayDays },
    weekendDays: { type: 'int', min: 0, max: MAX_WEEKEND_DAYS, default: DEFAULT_STATE.weekendDays },
    extraTripsPerMonth: { type: 'int', min: 0, max: MAX_EXTRA_TRIPS, default: DEFAULT_STATE.extraTripsPerMonth }
  }, {
    normalizeState: normalizeStateRuntime
  });

  const PRESET_BTN_MAP = [
    ['occasional', 'presetOccasionalBtn'],
    ['hybrid10m', 'presetHybrid10mBtn'],
    ['student9m', 'presetStudent9mBtn'],
    ['fulltime', 'presetFulltimeBtn']
  ];

  function detectMatchingPreset(state) {
    for (const [key, preset] of Object.entries(SCENARIO_PRESETS)) {
      if (
        state.fareTier === preset.fareTier &&
        state.activeMonths === preset.activeMonths &&
        state.weekdayDays === preset.weekdayDays &&
        state.weekendDays === preset.weekendDays &&
        state.extraTripsPerMonth === preset.extraTripsPerMonth
      ) {
        return key;
      }
    }
    return null;
  }

  function optionNameForCode(code, t) {
    if (code === 0) return t.optNameSingle;
    if (code === 1) return t.optNamePass30;
    if (code === 2) return t.optNamePass90;
    return t.optNameAnnual;
  }

  function nextBestNameForResult(res, t) {
    const entries = [
      { code: 0, cost: res.singleTotalSek },
      { code: 1, cost: res.pass30TotalSek },
      { code: 2, cost: res.pass90TotalSek },
      { code: 3, cost: res.pass365TotalSek }
    ].filter(e => e.code !== res.cheapestOptionCode);
    entries.sort((a, b) => a.cost - b.cost || a.code - b.code);
    return optionNameForCode(entries[0].code, t);
  }

  const workbench = CalculatorKit.mountCalculatorWorkbench({
    appId: 'se-sl-kort',
    release: typeof RELEASE === 'string' ? RELEASE : '',
    messages,
    matchLanguage,
    detectLanguage,
    stateSchema,
    normalizeState: normalizeStateRuntime,
    parseHashState: () => parseScenarioHash(location.hash),
    isLawReviewDue,
    inputs: [
      {
        id: 'activeMonthsInput',
        field: 'activeMonths',
        parse: raw => parseWholeIntStrict(raw, { min: MIN_ACTIVE_MONTHS, max: MAX_ACTIVE_MONTHS }),
        formatDisplay: val => String(Math.round(Number(val) || 1)),
        formatFocus: val => String(Math.round(Number(val) || 1)),
        stepDownId: 'activeMonthsDown',
        stepUpId: 'activeMonthsUp',
        stepDelta: 1,
        stepMin: MIN_ACTIVE_MONTHS,
        stepMax: MAX_ACTIVE_MONTHS
      },
      {
        id: 'weekdayDaysInput',
        field: 'weekdayDays',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_WEEKDAY_DAYS }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'weekdayDaysDown',
        stepUpId: 'weekdayDaysUp',
        stepDelta: 1,
        stepMin: 0,
        stepMax: MAX_WEEKDAY_DAYS
      },
      {
        id: 'weekendDaysInput',
        field: 'weekendDays',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_WEEKEND_DAYS }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'weekendDaysDown',
        stepUpId: 'weekendDaysUp',
        stepDelta: 1,
        stepMin: 0,
        stepMax: MAX_WEEKEND_DAYS
      },
      {
        id: 'extraTripsInput',
        field: 'extraTripsPerMonth',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_EXTRA_TRIPS }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'extraTripsDown',
        stepUpId: 'extraTripsUp',
        stepDelta: 1,
        stepMin: 0,
        stepMax: MAX_EXTRA_TRIPS
      }
    ],
    segmented: [
      {
        selector: '[data-fare-tier]',
        datasetKey: 'fareTier',
        field: 'fareTier'
      }
    ],
    renderView({ state, drafts, hasDraftError, lang, t }) {
      const tierHint = el('tierHint');
      if (tierHint) {
        tierHint.textContent = state.fareTier === 'reduced' ? t.tierHintReduced : t.tierHintAdult;
      }

      const activeDraftKeys = Object.keys(drafts);
      const matchedPreset = activeDraftKeys.length > 0 ? null : detectMatchingPreset(state);
      for (const [key, btnId] of PRESET_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(matchedPreset === key));
      }

      const previousInvalid = document.querySelector('input[aria-invalid]');
      if (previousInvalid) {
        previousInvalid.removeAttribute('aria-invalid');
        previousInvalid.removeAttribute('aria-describedby');
      }
      const existingErr = el('fieldError');

      const res = evaluateRuntimeWithDrafts(state, drafts);
      const lawBannerEl = el('lawReview');
      if (lawBannerEl) {
        lawBannerEl.hidden = !(
          isLawReviewDue() ||
          Boolean(res?.dateCtx?.staleRuleFallback) ||
          Boolean(res?.dateCtx?.reviewDue)
        );
      }

      const pill = el('statusPill');
      const banner = el('insightBanner');
      const heroOut = el('bestCostOut');

      if (!res.ok || (hasDraftError && activeDraftKeys.length > 0)) {
        const badInput = res.errorDomId ? el(res.errorDomId) : null;
        const minAttr = badInput?.dataset.min || '0';
        const maxAttr = badInput?.dataset.max || '';
        const errMsg = res.status === 'notApplicable'
          ? t.dateNotApplicableHint
          : t.invalidIntFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);

        if (badInput) {
          const errorNode = existingErr || document.createElement('small');
          errorNode.id = 'fieldError';
          errorNode.className = 'field-error';
          errorNode.setAttribute('role', 'alert');
          errorNode.textContent = errMsg;
          badInput.closest('.field').append(errorNode);
          badInput.setAttribute('aria-invalid', 'true');
          badInput.setAttribute('aria-describedby', errorNode.id);
        } else if (existingErr) {
          existingErr.remove();
        }

        // Retract all derived outputs + traceRuleVal + dynamic bar labels cleanly (R266).
        for (const id of DERIVED_OUTPUT_IDS) {
          const node = el(id);
          if (node) node.textContent = '—';
        }
        const b30Lbl = el('barPass30Label');
        if (b30Lbl) b30Lbl.textContent = t.barPass30Label;
        const b90Lbl = el('barPass90Label');
        if (b90Lbl) b90Lbl.textContent = t.barPass90Label;

        for (const fillId of ['barSingleFill', 'barPass30Fill', 'barPass90Fill', 'barAnnualFill']) {
          const f = el(fillId);
          if (f) {
            f.style.width = '0%';
            f.classList.remove('is-winner');
          }
        }
        for (const valId of ['barSingleVal', 'barPass30Val', 'barPass90Val', 'barAnnualVal']) {
          el(valId)?.classList.remove('accent-text');
        }
        pill.dataset.status = 'warn';
        pill.textContent = t.statusPaused;
        banner.dataset.tone = 'warn';
        banner.textContent = errMsg;
        return { actionsAllowed: false, snapshot: null };
      }

      if (existingErr) existingErr.remove();

      const traceNode = el('traceRuleVal');
      if (traceNode && res.snapshot) {
        traceNode.textContent = `${res.snapshot.ruleSetId} · ${res.snapshot.evaluationDate}`;
      }

      const winnerName = optionNameForCode(res.cheapestOptionCode, t);
      const nextBestName = nextBestNameForResult(res, t);
      heroOut.textContent = `${winnerName} · ${fmtSek(res.bestCostSek, lang)}${t.perYearSuffix}`;
      el('savingsInlineOut').textContent = t.subMetricSavingsFmt
        .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
        .replaceAll('{monthly}', fmtSek(res.effectiveMonthlyCostSek, lang))
        .replaceAll('{trips}', String(res.totalAnnualTrips));

      pill.dataset.status = 'ok';
      pill.textContent = res.savingsVsNextBestSek > 0
        ? t.statusWinnerSavingsFmt
            .replaceAll('{winner}', winnerName)
            .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
        : t.statusWinnerTieFmt.replaceAll('{winner}', winnerName);

      // Dynamic pass-count bar labels
      el('barPass30Label').textContent = t.barPass30LabelFmt.replaceAll('{count}', String(res.pass30Count));
      el('barPass90Label').textContent = t.barPass90LabelFmt.replaceAll('{count}', String(res.pass90Count));

      // 4-way visual annual cost bars
      const maxCost = Math.max(
        res.singleTotalSek,
        res.pass30TotalSek,
        res.pass90TotalSek,
        res.pass365TotalSek,
        1
      );
      const calcBarWidth = v => (v > 0 ? Math.min(100, Math.max(4, (v / maxCost) * 100)) : 0);

      const barSpecs = [
        [0, 'barSingleFill', 'barSingleVal', res.singleTotalSek],
        [1, 'barPass30Fill', 'barPass30Val', res.pass30TotalSek],
        [2, 'barPass90Fill', 'barPass90Val', res.pass90TotalSek],
        [3, 'barAnnualFill', 'barAnnualVal', res.pass365TotalSek]
      ];
      for (const [code, fillId, valId, amount] of barSpecs) {
        const isWin = res.cheapestOptionCode === code;
        const fNode = el(fillId);
        const vNode = el(valId);
        fNode.style.width = `${calcBarWidth(amount).toFixed(1)}%`;
        fNode.classList.toggle('is-winner', isWin);
        vNode.textContent = fmtSek(amount, lang);
        vNode.classList.toggle('accent-text', isWin);
      }

      // 4 KPI cells
      el('tripsOut').textContent = t.kpiTripsFmt.replaceAll('{annual}', String(res.totalAnnualTrips));
      el('tripsSub').textContent = t.kpiTripsSubFmt
        .replaceAll('{monthly}', String(res.totalTripsPerActiveMonth))
        .replaceAll('{days}', String(res.weeklyCommuteDays));

      el('monthlyOut').textContent = fmtSek(res.effectiveMonthlyCostSek, lang);

      el('breakEvenOut').textContent = t.kpiBreakEvenFmt.replaceAll('{trips}', String(res.breakEvenSingleVs30dTrips));
      el('breakEvenSub').textContent = t.kpiBreakEvenSubFmt.replaceAll('{annualTrips}', String(res.breakEvenSingleVsAnnualTrips));

      el('savingsSingleOut').textContent = fmtSek(res.savingsVsSingleSek, lang);
      el('savingsSingleSub').textContent = t.kpiSavingsSingleSubFmt
        .replaceAll('{single}', fmtSek(res.singleFareSek, lang))
        .replaceAll('{p30}', fmtSek(res.pass30FareSek, lang));

      // Contextual insight banner (tie-aware per P1-03)
      banner.dataset.tone = res.cheapestOptionCode === 0 ? 'info' : 'ok';
      if (res.savingsVsNextBestSek === 0) {
        banner.textContent = t.insightTieFmt
          .replaceAll('{winner}', winnerName)
          .replaceAll('{next}', nextBestName)
          .replaceAll('{cost}', fmtSek(res.bestCostSek, lang))
          .replaceAll('{trips}', String(res.totalAnnualTrips));
      } else if (res.cheapestOptionCode === 0) {
        banner.textContent = t.insightSingleWinsFmt
          .replaceAll('{trips}', String(res.totalAnnualTrips))
          .replaceAll('{single}', fmtSek(res.singleTotalSek, lang))
          .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtSek(res.secondBestCostSek, lang))
          .replaceAll('{be30}', String(res.breakEvenSingleVs30dTrips));
      } else if (res.cheapestOptionCode === 1) {
        banner.textContent = t.insightPass30WinsFmt
          .replaceAll('{count}', String(res.pass30Count))
          .replaceAll('{p30}', fmtSek(res.pass30TotalSek, lang))
          .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtSek(res.secondBestCostSek, lang))
          .replaceAll('{annual}', fmtSek(res.pass365TotalSek, lang));
      } else if (res.cheapestOptionCode === 2) {
        banner.textContent = t.insightPass90WinsFmt
          .replaceAll('{count}', String(res.pass90Count))
          .replaceAll('{p90}', fmtSek(res.pass90TotalSek, lang))
          .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtSek(res.secondBestCostSek, lang))
          .replaceAll('{months}', String(res.state.activeMonths));
      } else {
        banner.textContent = t.insightAnnualWinsFmt
          .replaceAll('{annual}', fmtSek(res.pass365TotalSek, lang))
          .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
          .replaceAll('{next}', nextBestName)
          .replaceAll('{nextCost}', fmtSek(res.secondBestCostSek, lang))
          .replaceAll('{vsSingle}', fmtSek(res.savingsVsSingleSek, lang))
          .replaceAll('{single}', fmtSek(res.singleTotalSek, lang));
      }

      return res;
    },
    buildSharePayload({ evalResult: res, state, lang, t, includePrivateScenario, isShareAction }) {
      const isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
      const baseUrl = isHttp ? location.origin + location.pathname : '';

      // Default-deny Share privacy (privacy.share: "none")
      if (isShareAction && !includePrivateScenario) {
        const pubText = t.sharePublicText;
        const copyText = baseUrl ? `${pubText}\n${baseUrl}` : pubText;
        return {
          title: document.title,
          text: pubText,
          url: baseUrl,
          copyText,
          copiedMessage: t.shareCopied
        };
      }

      const tierLabel = state.fareTier === 'reduced' ? t.tierReduced : t.tierAdult;
      const winnerName = optionNameForCode(res.cheapestOptionCode, t);
      const summary = t.summaryTemplate
        .replaceAll('{tier}', tierLabel)
        .replaceAll('{months}', String(state.activeMonths))
        .replaceAll('{days}', String(res.weeklyCommuteDays))
        .replaceAll('{extra}', String(state.extraTripsPerMonth))
        .replaceAll('{trips}', String(res.totalAnnualTrips))
        .replaceAll('{winner}', winnerName)
        .replaceAll('{best}', fmtSek(res.bestCostSek, lang))
        .replaceAll('{monthly}', fmtSek(res.effectiveMonthlyCostSek, lang))
        .replaceAll('{savings}', fmtSek(res.savingsVsNextBestSek, lang))
        .replaceAll('{single}', fmtSek(res.singleTotalSek, lang))
        .replaceAll('{p30}', fmtSek(res.pass30TotalSek, lang))
        .replaceAll('{p90}', fmtSek(res.pass90TotalSek, lang))
        .replaceAll('{annual}', fmtSek(res.pass365TotalSek, lang));

      const shareUrl = isHttp && includePrivateScenario ? baseUrl + encodeScenarioHash(state) : '';
      const bodyWithDisclaimer = `${summary}\n${t.disclaimerShort}`;
      const copyText = shareUrl ? `${bodyWithDisclaimer}\n${shareUrl}` : bodyWithDisclaimer;

      return {
        title: document.title,
        text: bodyWithDisclaimer,
        url: shareUrl,
        copyText,
        copiedMessage: shareUrl ? t.copiedSuccess : t.copied
      };
    },
    buildCsvRows({ evalResult: res, state, t }) {
      const winnerName = optionNameForCode(res.cheapestOptionCode, t);
      const tierLabel = state.fareTier === 'reduced' ? t.tierReduced : t.tierAdult;
      return [
        [{ kind: 'text', value: t.csvColItem }, { kind: 'text', value: t.csvColValue }, { kind: 'text', value: t.csvColUnit }],
        [{ kind: 'text', value: t.fareTierLabel }, { kind: 'text', value: tierLabel }, { kind: 'text', value: t.csvUnitTier }],
        [{ kind: 'text', value: t.activeMonthsLabel }, { kind: 'validated-number', minor: BigInt(state.activeMonths), digits: 0 }, { kind: 'text', value: t.csvUnitMonthsYr }],
        [{ kind: 'text', value: t.weekdayDaysLabel }, { kind: 'validated-number', minor: BigInt(state.weekdayDays), digits: 0 }, { kind: 'text', value: t.csvUnitDaysWk }],
        [{ kind: 'text', value: t.weekendDaysLabel }, { kind: 'validated-number', minor: BigInt(state.weekendDays), digits: 0 }, { kind: 'text', value: t.csvUnitDaysWk }],
        [{ kind: 'text', value: t.extraTripsLabel }, { kind: 'validated-number', minor: BigInt(state.extraTripsPerMonth), digits: 0 }, { kind: 'text', value: t.csvUnitTripsMo }],
        [{ kind: 'text', value: t.kpiTripsLabel }, { kind: 'validated-number', minor: BigInt(res.totalAnnualTrips), digits: 0 }, { kind: 'text', value: t.csvUnitTripsYr }],
        [{ kind: 'text', value: t.optNameSingle }, { kind: 'validated-number', minor: BigInt(res.singleTotalSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekYr }],
        [{ kind: 'text', value: `${res.pass30Count} × ${t.optNamePass30}` }, { kind: 'validated-number', minor: BigInt(res.pass30TotalSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekYr }],
        [{ kind: 'text', value: `${res.pass90Count} × ${t.optNamePass90}` }, { kind: 'validated-number', minor: BigInt(res.pass90TotalSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekYr }],
        [{ kind: 'text', value: t.optNameAnnual }, { kind: 'validated-number', minor: BigInt(res.pass365TotalSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekYr }],
        [{ kind: 'text', value: t.heroLabel }, { kind: 'text', value: winnerName }, { kind: 'text', value: t.csvUnitOption }],
        [{ kind: 'text', value: t.csvRowLowest }, { kind: 'validated-number', minor: BigInt(res.bestCostSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekYr }],
        [{ kind: 'text', value: t.csvRowSavingsNext }, { kind: 'validated-number', minor: BigInt(res.savingsVsNextBestSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekYr }],
        [{ kind: 'text', value: t.kpiMonthlyLabel }, { kind: 'validated-number', minor: BigInt(res.effectiveMonthlyCostSek), digits: 0 }, { kind: 'text', value: t.csvUnitSekMo }]
      ];
    }
  });

  // Wire 4 scenario presets via applyMutation so invalid drafts are cleared cleanly
  for (const [key, btnId] of PRESET_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    const preset = SCENARIO_PRESETS[key];
    btn.onclick = () => {
      workbench.applyMutation({
        patch: { ...preset },
        clearFieldDrafts: ['activeMonths', 'weekdayDays', 'weekendDays', 'extraTripsPerMonth'],
        mergeKey: `preset-${key}`
      });
    };
  }

  globalThis.webAppCanReload = () => Object.keys(workbench.getDrafts()).length === 0;
}

if (typeof module !== 'undefined') {
  module.exports = slCalcMod;
}
})();
