const messages = {
  sv: {
    name: 'Svenska',
    appTitle: 'SL-kort Kalkylator',
    regionBadge: 'SE · SL 2027',
    help: 'Hjälp & inställningar',
    language: 'Språk',
    share: 'Dela app-länk',
    shareResultBtn: 'Dela',
    shareIncludeScenarioLabel: 'Inkludera mina resdagar, månader & #-länk vid delning',
    sharePublicText: 'SL-kort Kalkylator (SE): Jämför SL enkelbiljett, 30-dagars-, 90-dagars- och årsbiljett helt lokalt i webbläsaren.',
    shareCopied: 'App-länk kopierad (utan personliga resdata)',
    copySummary: 'Kopiera',
    exportCsvBtn: 'CSV',
    printBtn: 'Skriv ut',
    reset: 'Återställ',
    close: 'Stäng',
    undo: 'Ångra',
    copied: 'Beräkning kopierad',
    copiedSuccess: 'Beräkning och länk kopierad',
    copyFallback: 'Automatisk kopiering ej tillgänglig — kopiera texten nedan.',
    copyManualHint: 'Markera och kopiera beräkningen:',
    clear: 'Återställ',
    csvExported: 'CSV exporterad',
    resetDone: 'Återställd till standardexempel',
    storageRecoveryMsg: 'Sparade inställningar hade ett nyare eller oläsbart format. Säkra standardvärden används.',
    storageRecoverBtn: 'Rensa sparade data',
    storageRecovered: 'Sparade data rensade',
    errorRecovery: 'Oväntat fel. Återställ inmatningar eller ladda om sidan.',
    lawReviewText: 'SL:s ordinarie biljettpriser gäller sedan 2025-01-08 (oförändrade ordinarie priser 2026 och 2027). Kontrollera aktuella priser på sl.se vid framtida taxeändringar.',

    heroLabel: 'Billigaste SL-biljetten på 12 månader',
    perYearSuffix: ' / år',
    subMetricSavingsFmt: 'Sparar {savings}/år mot näst billigaste · ~{monthly}/mån ({trips} resor/år)',
    statusWinnerSavingsFmt: '{winner} · sparar {savings}',
    statusWinnerTieFmt: '{winner} · samma pris',
    statusPaused: 'Beräkning pausad — kontrollera inmatning',

    optNameSingle: 'Enkelbiljett',
    optNamePass30: '30-dagarsbiljett',
    optNamePass90: '90-dagarsbiljett',
    optNameAnnual: 'Årsbiljett',

    barSingleLabel: 'Enkelbiljetter (75 min)',
    barPass30LabelFmt: '{count} × 30-dagars',
    barPass90LabelFmt: '{count} × 90-dagars',
    barAnnualLabel: '1 × Årsbiljett (365 d)',
    barPass30Label: '30-dagarsbiljett',
    barPass90Label: '90-dagarsbiljett',

    kpiTripsLabel: 'Beräknade resor / år',
    kpiTripsFmt: '{annual} resor',
    kpiTripsSubFmt: '{monthly} resor/aktiv mån · {days} d/vecka',
    kpiMonthlyLabel: 'Snittkostnad / månad',
    kpiMonthlySubFmt: 'Utslaget på 12 månader',
    kpiBreakEvenLabel: 'Brytpunkt 30-dagars',
    kpiBreakEvenFmt: '{trips} resor / 30 d',
    kpiBreakEvenSubFmt: 'Årsbiljett brytpunkt: {annualTrips} resor/år',
    kpiSavingsSingleLabel: 'Besparing mot enkelbiljett',
    kpiSavingsSingleSubFmt: 'Enkelpris: {single} · 30 d: {p30}',

    presetLabel: 'Snabbval (4 vinnarscenarier)',
    presetOccasional: 'Sällan · 2 d/v',
    presetHybrid10m: 'Hybrid · 10 mån',
    presetStudent9m: 'Student · 9 mån',
    presetFulltime: 'Heltid · 11 mån',

    fareTierLabel: 'Priskategori (SL ordinarie taxa)',
    tierAdult: 'Vuxen (43 kr / 1 060 kr)',
    tierReduced: 'Rabatterat (26 kr / 650 kr)',
    tierHintAdult: 'Ordinarie vuxentaxa i hela Stockholms län: Enkel 43 kr · 30 d 1 060 kr · 90 d 3 070 kr · År (365 d) 11 130 kr.',
    tierHintReduced: 'Ungdom <20 år, pensionär 65+, <65 med sjuk-/aktivitetsersättning eller student 20+ (≥75 %, CSN, Mecenat/STUK med SL-logga): 26 / 650 / 1 880 / 6 830 kr.',

    activeMonthsLabel: 'Aktiva pendlingsmånader per år (1–12)',
    weekdayDaysLabel: 'Vardagar per aktiv vecka (0–5)',
    weekendDaysLabel: 'Helgdagar per aktiv vecka (0–2)',
    extraTripsLabel: 'Extra enkelresor per aktiv månad (0–40)',

    insightSingleWinsFmt: 'Med {trips} resor/år kostar enkelbiljetter {single} — {savings} billigare än {next} ({nextCost}). Du når inte brytpunkten på {be30} resor per 30 dagar.',
    insightTieFmt: 'Exakt lika pris: {winner} och {next} kostar båda {cost} för {trips} resor/år. Enkelbiljett ger störst flexibilitet vid exakt samma kostnad.',
    insightPass30WinsFmt: '{count} × 30-dagarsbiljett ({p30}) vinner med {savings} mot {next} ({nextCost}). Genom att pausa kortet under inaktiva månader slår du årsbiljetten ({annual}).',
    insightPass90WinsFmt: '{count} × 90-dagarsbiljett ({p90}) vinner med {savings} mot {next} ({nextCost}) — förutsatt {months} sammanhängande aktiva månader.',
    insightAnnualWinsFmt: 'Årsbiljett ({annual}, 365 dagar) vinner med {savings} mot {next} ({nextCost}) och sparar {vsSingle} mot enkelbiljetter ({single}).',

    invalidIntFmt: 'Ange ett heltal mellan {min} och {max}.',
    dateNotApplicableHint: 'Datumet ligger utanför giltighetsperioden för SL-taxan 2025–2027.',

    formulaRuleBar: 'Exakt heltalsaritmetik i SEK (BigInt HALF_UP/CEIL) · 12×30 d / 4×90 d = 360 d vs. År 365 d · 90 d antar sammanhängande månader',
    traceLabel: 'Aktivt regelset:',
    disclaimerShort: 'Vägledande jämförelse utifrån SL:s ordinarie biljettpriser (sedan 2025-01-08, oförändrade 2027). Exkluderar Arlandapassage (162 kr fr.o.m. 7 jan 2027), korttidsbiljetter, UL/SL-biljetter och skatteavdrag.',

    rulesHeading: 'Officiella SL-priser (sedan 2025-01-08, oförändrade 2026–2027)',
    rulesBody: 'Vuxen: Enkelbiljett 75 min = 43 kr, 30-dagarsbiljett = 1 060 kr, 90-dagarsbiljett = 3 070 kr, Årsbiljett (365 dagar) = 11 130 kr. Rabatterat (ungdom <20 år, pensionär 65+, <65 år med sjukersättning/aktivitetsersättning samt student 20+ som studerar minst 75 % på hel termin vid CSN-berättigad utbildning med Mecenat- eller STUK-kort med SL-logotyp): Enkel = 26 kr, 30-dagars = 650 kr, 90-dagars = 1 880 kr, Årsbiljett = 6 830 kr. 30-dagarsbiljett lönar sig från 25 resor/30 d för vuxen och från 26 resor/30 d för rabatterat (exakt lika vid 25 resor = 650 kr).',
    scopeHeading: 'Avgränsning, 360 vs 365 dagar, Arlanda & Skatteverket 2026–2027',
    scopeBody: 'Jämför SL:s ordinarie pendlingsbiljetter i Stockholms län. 12 × 30-dagars- och 4 × 90-dagarsbiljetter täcker 360 dagar medan årsbiljetten täcker 365 dagar (+5 dagars giltighet); 90-dagarsberäkningen antar sammanhängande aktiva månader. Korttidsbiljetter (24 h 180 kr, 72 h 360 kr, 7 dagar 470 kr vuxen), grönt SL-kort (50 kr), Arlandapassage (157 kr t.o.m. 6 jan 2027, 162 kr/passage fr.o.m. 7 jan 2027 för 18+, 0 kr <18 år), kombinerade UL/SL-biljetter (höjs 7 jan 2027), vårterminsbiljett för studenter 20+ (2 000 kr, 11 jan–13 jun 2027) samt den utgångna tillfälliga statliga 30-dagarssubventionen (1 juli–2 dec 2026) ingår inte. Enligt Skatteverket höjdes avdragsgränsen för arbetsresor till 15 000 kr fr.o.m. inkomstår 2026 (upp från 11 000 kr år 2025), så ett SL-årskort ensamt når inte upp till gränsen.',
    disclaimerHeading: 'Ansvarsfriskrivning & integritet',
    disclaimerBody: 'Alla beräkningar sker 100 % lokalt i din webbläsare utan serveranrop. Delningsknappen delar som standard endast app-länken utan dina resdagar eller belopp om du inte uttryckligen aktiverar scenario-delning. Kontrollera alltid slutgiltiga priser på sl.se.',

    summaryTemplate: 'SL-kort ({tier}) · {months} aktiva mån · {days} d/v + {extra} extra/mån ({trips} resor/år)\nBästa val: {winner} ({best}/år · ~{monthly}/mån, sparar {savings}/år)\nEnkelbiljetter: {single} | 30-dagars: {p30} | 90-dagars: {p90} | Årsbiljett: {annual}',
    csvColItem: 'Post',
    csvColValue: 'Värde',
    csvColUnit: 'Enhet',
    csvRowLowest: 'Lägsta årskostnad',
    csvRowSavingsNext: 'Besparing mot näst billigaste',
    csvUnitTier: 'kategori',
    csvUnitMonthsYr: 'mån/år',
    csvUnitDaysWk: 'd/vecka',
    csvUnitTripsMo: 'resor/mån',
    csvUnitTripsYr: 'resor/år',
    csvUnitSekYr: 'SEK/år',
    csvUnitSekMo: 'SEK/mån',
    csvUnitOption: 'val',

    checkUpdate: 'Sök efter uppdateringar och installera',
    checking: 'Söker efter uppdateringar…',
    latest: 'Du har redan den senaste versionen.',
    updated: 'Uppdaterad. Starta om appen för att använda den nya versionen.',
    updateFailed: 'Kunde inte söka efter uppdateringar just nu.',
    updates: 'Installerade appar uppdateras bara när du trycker på ”Sök efter uppdateringar och installera”.',
    browserUpdates: 'Webbläsarversionen hämtar nya uppdateringar när du är ansluten. Ladda ner offline-HTML för en fast lokal kopia.',
    download: 'Ladda ner offline-HTML',
    downloadHelp: 'Sparar en fristående HTML-fil som fungerar helt offline utan internet.',
    fixedVersion: 'Detta är en fast offline-HTML-fil. Den uppdaterar aldrig sig själv automatiskt.',
    pastTitle: 'Versionshistorik',
    pastCurrent: 'Aktuell version',
    pastHint: 'Tidigare arkiverade versioner laddas bara när du öppnar dem.',
    openPast: 'Öppna',
    savePast: 'Spara',
    pastAll: 'Visa alla versioner',
    pastLoading: 'Laddar versionshistorik…',
    pastEmpty: 'Inga arkiverade versioner ännu.',
    pastUnavailable: 'Versionshistorik är inte tillgänglig offline.',
    installApple: 'Öppna i Safari, tryck på Dela och välj ”Lägg till på hemskärmen”.',
    installAndroid: 'Öppna i Chrome, tryck på menyn och välj ”Installera app” eller ”Lägg till på startskärmen”.',
    author: "TaiOne låter som Taiwan. Om de här små verktygen gör din vardag lite enklare hoppas jag att de för Taiwan lite närmare ditt hjärta.",
    moreApps: 'Fler appar från TaiOne ↗',
    moreAppsAria: 'Utforska fler appar från TaiOne',
    feedback: 'Rapportera fel / förslag / önskemål'
  },
  en: {
    name: 'English',
    appTitle: 'Stockholm SL Pass Calculator',
    regionBadge: 'SE · SL 2027',
    help: 'Help & settings',
    language: 'Language',
    share: 'Share app link',
    shareResultBtn: 'Share',
    shareIncludeScenarioLabel: 'Include my travel days, months & #-link when sharing',
    sharePublicText: 'Stockholm SL Pass Calculator (SE): Compare SL Single Tickets, 30-Day, 90-Day, and Annual Pass 100% locally.',
    shareCopied: 'App link copied (without personal travel inputs)',
    copySummary: 'Copy',
    exportCsvBtn: 'CSV',
    printBtn: 'Print',
    reset: 'Reset',
    close: 'Close',
    undo: 'Undo',
    copied: 'Summary copied',
    copiedSuccess: 'Summary and scenario link copied',
    copyFallback: 'Automatic copy unavailable — copy the selected text below.',
    copyManualHint: 'Select and copy the calculation:',
    clear: 'Reset',
    csvExported: 'CSV exported',
    resetDone: 'Reset to default example',
    storageRecoveryMsg: 'Saved settings used a newer or unreadable format. Safe defaults are active.',
    storageRecoverBtn: 'Reset saved data',
    storageRecovered: 'Saved data cleared',
    errorRecovery: 'Unexpected error. Reset inputs or reload the page.',
    lawReviewText: 'Official SL ordinary fares effective since 2025-01-08 (ordinary fares unchanged in 2026 and 2027). Check sl.se for any future tariff adjustments.',

    heroLabel: 'Cheapest SL ticket over 12 months',
    perYearSuffix: ' / yr',
    subMetricSavingsFmt: 'Saves {savings}/yr vs next best · ~{monthly}/mo ({trips} trips/yr)',
    statusWinnerSavingsFmt: '{winner} · save {savings}',
    statusWinnerTieFmt: '{winner} · exact tie',
    statusPaused: 'Calculation paused — check input',

    optNameSingle: 'Single Tickets',
    optNamePass30: '30-Day Pass',
    optNamePass90: '90-Day Pass',
    optNameAnnual: 'Annual Pass',

    barSingleLabel: 'Single Tickets (75 min)',
    barPass30LabelFmt: '{count} × 30-Day Pass',
    barPass90LabelFmt: '{count} × 90-Day Pass',
    barAnnualLabel: '1 × Annual Pass (365 d)',
    barPass30Label: '30-Day Pass',
    barPass90Label: '90-Day Pass',

    kpiTripsLabel: 'Estimated trips / year',
    kpiTripsFmt: '{annual} trips',
    kpiTripsSubFmt: '{monthly} trips/active mo · {days} d/wk',
    kpiMonthlyLabel: 'Effective monthly cost',
    kpiMonthlySubFmt: 'Averaged over 12 months',
    kpiBreakEvenLabel: '30-Day break-even',
    kpiBreakEvenFmt: '{trips} trips / 30 d',
    kpiBreakEvenSubFmt: 'Annual break-even: {annualTrips} trips/yr',
    kpiSavingsSingleLabel: 'Savings vs single tickets',
    kpiSavingsSingleSubFmt: 'Single: {single} · 30d: {p30}',

    presetLabel: 'Quick scenarios (4 distinct winners)',
    presetOccasional: 'Occasional · 2 d/w',
    presetHybrid10m: 'Hybrid · 10 mo',
    presetStudent9m: 'Student · 9 mo',
    presetFulltime: 'Full-time · 11 mo',

    fareTierLabel: 'Fare category (SL ordinary tariff)',
    tierAdult: 'Adult (SEK 43 / 1,060)',
    tierReduced: 'Reduced (SEK 26 / 650)',
    tierHintAdult: 'Ordinary adult fares across Stockholm County: Single SEK 43 · 30d SEK 1,060 · 90d SEK 3,070 · Annual (365d) SEK 11,130.',
    tierHintReduced: 'Youth <20, pensioner 65+, <65 with sjuk-/aktivitetsersättning, or student 20+ (≥75%, CSN, Mecenat/STUK SL logo): SEK 26 / 650 / 1,880 / 6,830.',

    activeMonthsLabel: 'Active commuting months per year (1–12)',
    weekdayDaysLabel: 'Weekdays per active week (0–5)',
    weekendDaysLabel: 'Weekend days per active week (0–2)',
    extraTripsLabel: 'Extra single trips per active month (0–40)',

    insightSingleWinsFmt: 'At {trips} trips/yr, Single Tickets cost {single} — {savings} cheaper than {next} ({nextCost}). You stay below the {be30} trips/30d pass break-even.',
    insightTieFmt: 'Exact cost tie: {winner} and {next} both cost {cost} for {trips} trips/yr. Single Tickets keep maximum flexibility at the same price.',
    insightPass30WinsFmt: '{count} × 30-Day Passes ({p30}) win by {savings} over {next} ({nextCost}). Pausing during inactive months beats the Annual Pass ({annual}).',
    insightPass90WinsFmt: '{count} × 90-Day Passes ({p90}) win by {savings} over {next} ({nextCost}) — assuming {months} consecutive active months.',
    insightAnnualWinsFmt: 'Annual Pass ({annual}, 365 days) wins by {savings} over {next} ({nextCost}) and saves {vsSingle} compared to Single Tickets ({single}).',

    invalidIntFmt: 'Enter a whole number between {min} and {max}.',
    dateNotApplicableHint: 'Evaluation date is outside the active 2025–2027 SL tariff period.',

    formulaRuleBar: 'Exact whole-SEK integer math (BigInt HALF_UP/CEIL) · 12×30d / 4×90d = 360d vs. Annual 365d · 90d assumes consecutive months',
    traceLabel: 'Active ruleset:',
    disclaimerShort: 'Indicative comparison using official SL ordinary fares (effective 2025-01-08, unchanged in 2027). Excludes Arlanda passage fee (SEK 162 from 7 Jan 2027), short-term passes, UL/SL combined passes, and tax deductions.',

    rulesHeading: 'Official SL Fares (Effective 2025-01-08, Unchanged in 2026–2027)',
    rulesBody: 'Adult: Single ticket (75 min) = SEK 43, 30-day pass = SEK 1,060, 90-day pass = SEK 3,070, Annual pass (365 days) = SEK 11,130. Reduced (youth under 20, pensioners 65+, age <65 receiving sjukersättning/aktivitetsersättning with Försäkringskassan certificate, or students 20+ studying ≥75% full term in CSN-eligible education with a Mecenat or STUK card bearing the SL logo): Single = SEK 26, 30-day = SEK 650, 90-day = SEK 1,880, Annual = SEK 6,830. The 30-day pass beats single tickets from 25 trips/30d (adult) and from 26 trips/30d (reduced; exact tie at 25 trips = SEK 650).',
    scopeHeading: 'Scope, 360 vs 365 Days, Arlanda & Skatteverket 2026–2027',
    scopeBody: 'Compares SL ordinary commuter tickets across Stockholm County. Note that 12 × 30-day and 4 × 90-day passes cover 360 days whereas the Annual pass covers 365 days (+5 extra days), and 90-day pass counts assume consecutive active months. Excludes visitor short-term passes (24h SEK 180, 72h SEK 360, 7-day SEK 470 adult), physical green SL card fee (SEK 50), Arlanda C passage supplement (SEK 157 through 6 Jan 2027; SEK 162 from 7 Jan 2027 for age 18+, SEK 0 under 18), UL/SL combined passes (increased 7 Jan 2027), spring-term student ticket (SEK 2,000, 11 Jan–13 Jun 2027), and the expired 2026 state 30-day subsidy (1 Jul–2 Dec 2026). Skatteverket raised the commuter tax deduction threshold from SEK 11,000 (2025) to SEK 15,000 from income year 2026 onward, so an SL adult annual pass (SEK 11,130) alone does not exceed the threshold.',
    disclaimerHeading: 'Disclaimer & Privacy',
    disclaimerBody: 'All calculations run 100% locally in your browser with zero network requests. Share defaults to the public app URL only without your travel days or costs unless you explicitly opt in. Always verify final prices at sl.se.',

    summaryTemplate: 'SL Pass ({tier}) · {months} active mo · {days} d/wk + {extra} extra/mo ({trips} trips/yr)\nBest option: {winner} ({best}/yr · ~{monthly}/mo, save {savings}/yr)\nSingle: {single} | 30-Day: {p30} | 90-Day: {p90} | Annual: {annual}',
    csvColItem: 'Item',
    csvColValue: 'Value',
    csvColUnit: 'Unit',
    csvRowLowest: 'Lowest annual cost',
    csvRowSavingsNext: 'Savings vs next best',
    csvUnitTier: 'tier',
    csvUnitMonthsYr: 'months/yr',
    csvUnitDaysWk: 'days/wk',
    csvUnitTripsMo: 'trips/mo',
    csvUnitTripsYr: 'trips/yr',
    csvUnitSekYr: 'SEK/yr',
    csvUnitSekMo: 'SEK/mo',
    csvUnitOption: 'option',

    checkUpdate: 'Check for updates and install',
    checking: 'Checking for updates…',
    latest: 'You already have the latest version.',
    updated: 'Updated. Reopen the app to use the new version.',
    updateFailed: 'Could not check for updates right now.',
    updates: 'Installed apps only update when you tap “Check for updates and install”.',
    browserUpdates: 'The browser version fetches updates when online. Download offline HTML for a fixed local copy.',
    download: 'Download offline HTML',
    downloadHelp: 'Saves a standalone HTML file that works completely offline.',
    fixedVersion: 'This is a fixed offline HTML copy. It never updates itself automatically.',
    pastTitle: 'Version history',
    pastCurrent: 'Current version',
    pastHint: 'Archived versions are only loaded on demand.',
    openPast: 'Open',
    savePast: 'Save',
    pastAll: 'Show all versions',
    pastLoading: 'Loading version history…',
    pastEmpty: 'No archived versions yet.',
    pastUnavailable: 'Version history is unavailable offline.',
    installApple: 'Open in Safari, tap Share, then choose “Add to Home Screen”.',
    installAndroid: 'Open in Chrome, open the menu, then choose “Install app” or “Add to Home screen”.',
    author: "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    moreApps: 'More apps by TaiOne ↗',
    moreAppsAria: 'Explore more apps by TaiOne',
    feedback: 'Report issue / suggestion / wish'
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (base === 'sv') return 'sv';
  if (base === 'en') return 'en';
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
