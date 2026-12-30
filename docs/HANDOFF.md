# HANDOFF — `se-sl-kort`

- **版本**：`v001 · Beta`（`(A)` 類硬法規地區限定：`data-region="SE"`、`SE-AB`、`Europe/Stockholm`、`SEK`、`[sv, en]` 雙語 UI ＋ 18 語 `tools/directory-names.json`）
- **測試矩陣**：已確認 [tools/test-profile.json](../tools/test-profile.json)（`status: "confirmed"`、`checkedVersion: "v001"`）
- **官方費率依據**：SL（Storstockholms Lokaltrafik / Region Stockholm）自 `2025-01-08` 生效之常規票價（2026 常規票價不變；2026 下半年臨時 30 天半價補貼已於 2026-12-02 結束）：
  - Vuxen：單程 43 kr ／ 30 天 1 060 kr ／ 90 天 3 070 kr ／ 年票（365 天）11 130 kr
  - Rabatterat：單程 26 kr ／ 30 天 650 kr ／ 90 天 1 880 kr ／ 年票（365 天）6 830 kr；適用對象涵蓋 20 歲以下青年、65+ 敬老、65 歲以下領取 `sjukersättning / aktivitetsersättning`（持 Försäkringskassan 證明），以及 20+ 歲修習 ≥75% 完整學期 CSN 認證課程且持附 SL 標誌之 Mecenat／STUK 學生證者。
  - 官方來源：`https://sl.se/biljetter/sortiment-och-regler/`、`https://sl.se/biljetter/sortiment-och-regler/rabatter/studenter-over-20-ar`、`https://sl.se/biljetter/sortiment-och-regler/rabatter/formanstagare-och-fortidspensionarer`。
  - 揭露與假設：年度通勤趟數採單步整數四捨五入（`round((wd+we)*2*activeMonths*30/7) + activeMonths*extra`）防範逐月累積誤差；12×30 天／4×90 天覆蓋 360 天而年票覆蓋 365 天（+5 天）；90 天票 `ceil(activeMonths/3)` 假設連續活躍月份；排除 24h/72h/7d 觀光票、綠卡 50 kr、Arlanda 通道費 157 kr（18+）、UL/SL 聯票與 Skatteverket 2026 通勤抵稅（門檻 15 000 kr）。
- **硬防線與架構**：
  - 純 `BigInt` 整數 SEK 運算（`calculator-kit` descriptor `lookup.exact`），16 組獨立 Oracle ＋ 8 組 R230 探針。
  - 嚴格防止 `weekdayDays + weekendDays > 7`（分別限制 `0..5` 與 `0..2`）。
  - R266 撤回護欄：`DERIVED_OUTPUT_IDS` 包含 `traceRuleVal`，無效草稿同步撤回所有衍生數值、規則集追蹤碼與動態橫條標籤。
  - 平手感知洞察文案（精確平手時顯示 `insightTieFmt`）、雙語在地化 UTF-8 CSV 匯出、A4 列印與離線單檔 `offline.html`。
- **發布狀態**：已完成 Codex Round-2 獨立官方法規與程式碼審核（`96/100 PASS: 0 P0 / 0 P1`，17,712 組窮舉交叉驗算零差異）、本機 `main` commit 與 Local `catalog.mjs` 登記，待 GH 發布員單線建倉、推送與投遞 `directory-queue`。
