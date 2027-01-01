# HANDOFF — `se-sl-kort`

- **版本**：`v003 · Beta`（`(A)` 類硬法規地區限定：`data-region="SE"`、`SE-AB`、`Europe/Stockholm`、`SEK`、`[sv, en]` 雙語 UI ＋ 18 語 `tools/directory-names.json`）
- **測試矩陣**：已確認 [tools/test-profile.json](../tools/test-profile.json)（`status: "confirmed"`、`checkedVersion: "v003"`）
- **官方費率依據（2027-01-01 複核）**：SL（Storstockholms Lokaltrafik / Region Stockholm）自 `2025-01-08` 生效之常規票價，Region Stockholm 預算案決議 **2026 及 2027 常規票價維持不變**（`effectiveFrom: 2025-01-08`、`effectiveTo: 2027-12-31`、`reviewDue: 2028-01-01`、`ruleSet: se-sl-2025-2027`；2026 下半年臨時 30 天半價補貼已於 2026-12-02 結束）：
  - Vuxen：單程 43 kr ／ 30 天 1 060 kr ／ 90 天 3 070 kr ／ 年票（365 天）11 130 kr
  - Rabatterat：單程 26 kr ／ 30 天 650 kr ／ 90 天 1 880 kr ／ 年票（365 天）6 830 kr；適用對象涵蓋 20 歲以下青年、65+ 敬老、65 歲以下領取 `sjukersättning / aktivitetsersättning`（持 Försäkringskassan 證明），以及 20+ 歲修習 ≥75% 完整學期 CSN 認證課程且持附 SL 標誌之 Mecenat／STUK 學生證者。
  - 官方來源：`https://sl.se/biljetter/sortiment-och-regler/`、`https://sl.se/biljetter/sortiment-och-regler/rabatter/studenter-over-20-ar`、`https://sl.se/biljetter/sortiment-och-regler/rabatter/formanstagare-och-fortidspensionarer`、`https://www.skatteverket.se/`。
  - 揭露與假設：年度通勤趟數採單步整數四捨五入（`round((wd+we)*2*activeMonths*30/7) + activeMonths*extra`）防範逐月累積誤差；12×30 天／4×90 天覆蓋 360 天而年票覆蓋 365 天（+5 天）；90 天票 `ceil(activeMonths/3)` 假設連續活躍月份；排除 24h/72h/7d 觀光票、綠卡 50 kr、Arlanda 通道費（2027-01-06 前 157 kr、2027-01-07 起調升至 162 kr，18+）、UL/SL 聯票（2027-01-07 調漲）、學生春季學期票（2 000 kr，2027-01-11～06-13）、已屆期之 2026 臨時 30 天半價補貼與 Skatteverket 通勤抵稅（2026 所得年度起門檻 15 000 kr）。
- **硬防線與架構**：
  - 純 `BigInt` 整數 SEK 運算（`calculator-kit` v1.1.0，`lookup.exact`），16 組獨立 Oracle ＋ 8 組 R230 探針。
  - 嚴格防止 `weekdayDays + weekendDays > 7`（分別限制 `0..5` 與 `0..2`）。
  - R266 撤回護欄：`DERIVED_OUTPUT_IDS` 包含 `traceRuleVal`，無效草稿同步撤回所有衍生數值、規則集追蹤碼與動態橫條標籤。
  - 44px 行動端觸控熱區已落盤並通過 `stability-smoke`。
  - `docs/LAW-SPEC.md` 已依 R274 全面對齊實際 4 票種執行期結構（`R0-VERIFIED`）與 2027 常規費率。
- **維護與驗收狀態（MAINT-0101，2027-01-01）**：
  - 已完成原本停在 1/3 之 3 步 Rebase（完整保留 `calculator-kit` v1.1.0、`LAW-SPEC` 與 `44px` 修復），並完成 2027 法規窗口展延、`LAW-SPEC.md` 對齊、`v003` 離線單檔重建與全套本機門檻驗證。
  - **僅完成本機修復與提交（未執行 `git push` / 發布 / `directory-queue`）**；**待 Codex ThinkTank-2 / Maintenance Control / 獨立驗收中心複驗**。
