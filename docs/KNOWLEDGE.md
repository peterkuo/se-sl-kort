# KNOWLEDGE — `se-sl-kort`

## 🎯 願景、憲法與真人原話
- 定位：瑞典斯德哥爾摩 SL（Storstockholms Lokaltrafik）通勤族 100% 本機離線比價工具，秒算 12 個月內買單程票（Enkelbiljett）、30 天票（30-dagarsbiljett）、90 天票（90-dagarsbiljett）或年票（Årsbiljett）哪種最省。
- 嚴守 `R254` / `R266` / `R110` / `R053` 規範與純 `BigInt` 整數貨幣運算。

## 💡 給人看的技術真相與決策依據
- **為什麼設計 `activeMonths`（1–12 月）**：瑞典上班族常見 4–5 週暑假或季節性遠端（活躍 10 個月時，10×30 天票 = 10 600 kr 反而比年票 11 130 kr 省 530 kr；學生 9 個月學年買 3×90 天票 = 5 640 kr 比 9×30 天票 5 850 kr 省 210 kr、比年票 6 830 kr 省 1 190 kr），透過 `activeMonths` 讓 4 種 SL 票券都能在真實情境中勝出。
- **為什麼不強行套用 Skatteverket 通勤抵稅**：瑞典國會已將 2026 所得年度通勤抵稅門檻由 11 000 kr 調高至 **15 000 kr**；SL 成人年票僅 11 130 kr，單獨購買不達抵稅門檻，因此在說明與排除條款如實揭露而不扭曲票價比較。
- **為什麼 `effectiveFrom` 設為 `2025-01-08` 且 `effectiveTo` 延至 `2027-12-31`**：SL 現行常規票價自 2025 年 1 月 8 日生效，Region Stockholm 預算案已確認 2026 與 2027 年常規票價皆維持不變（2026/7/1–12/2 臨時 30 天半價補貼已屆期；僅 Arlanda 通道費 157→162 kr 與 UL/SL 聯票於 2027-01-07 調漲，均已於排除條款揭露），因此維持真實生效日 `2025-01-08` 並展延規則集至 `2027-12-31`（`reviewDue: 2028-01-01`）。

## ⭐ 核心決策與踩坑解法
- `weekdayDays`（`0..5`）與 `weekendDays`（`0..2`）拆欄驗證，天然確保單週總通勤日永不超過 7 天。
- `DERIVED_OUTPUT_IDS` 明確列入 `traceRuleVal`，無效草稿時一併撤回動態橫條張數標籤（`barPass30Label`、`barPass90Label`）與所有 KPI。

## 📥 近期收件區
- `2027-01-01`（MAINT-0101 / Inbox #655）：完成未竟 3 步 Rebase（保留 `calculator-kit` v1.1.0、`LAW-SPEC`、`44px` 觸控修正）；經 `sl.se` / Region Stockholm 官方複核確認 2027 常規票價凍結不變（43/26、1 060/650、3 070/1 880、11 130/6 830 kr），重寫 `docs/LAW-SPEC.md` 1:1 對齊 4 票種執行期結構與 6 組手算驗證，展延 `se-sl-2025-2027` 規則集至 `2027-12-31`（`reviewDue: 2028-01-01`），更新 Arlanda 2027-01-07 調整至 162 kr 揭露，升版 `v003` 並重建 `offline.html`（僅本機提交，待 Codex 獨立複驗）。
- `2026-12-30`：初版 `v001 · Beta` 建置完成；依 Codex R1 審計完成 3 P1 + 3 P2 修繕（年度趟數單步四捨五入、360 vs 365 天揭露、完整 Rabatterat 資格與官方連結、平手感知洞察文案、90 天連續月假設、Oracle origin 與雙語 CSV／免責對齊，共 16 Oracles ＋ 8 R230 probes）。
