# Code map

Back to [[HOME]] · Made by `tools/vault/codemap.mjs`, run by `npm run check`: **don't edit by hand**. The numbers are lines of `src/App.jsx` (or `electron/main.cjs`) at the last check: read the file at that line instead of searching it. A file edited since the last check may have moved by a few lines.

## Key tables and helpers
`store` 379 · `rawStore` 333 · `flowEl` 281 · `ld` 127 · `toLight` 164 · `lightCss` 310 · `LIGHT_EXTRA` 1322 · `PAGE_BG` 1287 · `TILE` 1781 · `LG_LENS` 149 · `GLASS_KEY` 134 · `glassK` 137 · `THEME_KEY` 113 · `migrateSpending` 1634 · `migrateIncomes` 1688 · `MAX_AMOUNT` 1613 · `fmt` 25025 · `fmtLive` 25046 · `liveText` 1250 · `curBody` 7397 · `curLive` 7405 · `sanitizeAmount` 2729 · `grp` 7798 · `SHOT_KEYS` 7184 · `CARD_TINT` 9646 · `DG_W` 10754 · `DG_SIZE` 10745 · `DGH` 11242 · `dgPlan` 11249 · `dgRoom` 11244 · `dgRows` 11261 · `projectMonth` 6813 · `useCmds` 1545 · `openCtx` 1491 · `warmWhenIdle` 610 · `warmFonts` 1211 · `YEARS` 16377 · `hlReadTimetable` 21923 · `hlAsgReadMany` 20776 · `CROC_LOGO` 2077

## Shared pieces (every side)
Notes: [[notes/style]]

`BkTip` 533 · `Linger` 555 · `CountNum` 1831 · `Num` 1843 · `CurrencyRoll` 1960 · `DigitRoll` 1973 · `InfoTip` 2281 · `FinShotRows` 4296 · `FinShotSheet` 4359 · `PlusIcon` 7129 · `MinusIcon` 7135 · `CurRoll` 7422 · `SlideSeg` 7439 · `Pick` 7470 · `Scn` 14207 · `ScnSwap` 14277

## Undo
Notes: [[notes/data-export-undo]]

`UndoNote` 1458

## Navigation and settings
Notes: [[notes/navigation-settings]]

`CtxMenu` 1497 · `CmdBar` 1550 · `Kb` 3946 · `SideNav` 4666 · `HamburgerIcon` 6626 · `ThemeSwitch` 8053 · `GlassSlider` 8069 · `SetSay` 8112 · `SetGroup` 8129 · `KbFold` 8141 · `XcleanNote` 8216 · `SettingsPop` 8229 · `SetDo` 8292 · `SetNum` 8298

## Charts
Notes: [[notes/charts]]

`GhostLine` 1930 · `CmpButton` 1938 · `RangePop` 5374 · `HoverSlot` 6215 · `GlassTip` 6222

## Panels before an app
Notes: [[notes/stage]]

`SimChip` 1987 · `CardPattern` 2021 · `CrocLogo` 2078 · `CardFace` 2319 · `PuzzleBody` 2337 · `ArenaSkin` 2364 · `ArenaBody` 2372 · `Chevron` 2403 · `PythonBody` 2410 · `CoinFace` 2577 · `BtcCoin` 2586 · `FxDie` 2607 · `IdxGlobe` 2698 · `RollWord` 3588 · `HlRings3D` 24717 · `FaWallet` 24755 · `FaCoin` 24769 · `FaGlobe` 24780 · `FaDie` 24791 · `FootLogo` 24803

## Accounts
Notes: [[notes/accounts]]

`AvBack` 2231 · `Avatar` 2235 · `AccountGate` 3632

## Logging on the finance side
Notes: [[notes/finance-day]]

`TrashIcon` 2714 · `AmountField` 2792 · `NoteFold` 3055 · `PartLines` 3202 · `QlDate` 3970 · `QuickLog` 4384 · `RowAmt` 4910

## Split bill
Notes: [[notes/split-bill]]

`SplitFold` 3092 · `BillRate` 3367 · `BillSplit` 3376

## Year and month panels, wrapped
Notes: [[notes/year-month-panels]]

`PxCount` 3273 · `PxFig` 3274 · `WrHeroNum` 3303 · `WrList` 5661 · `CatTitleReel` 6651 · `CatReel` 7107 · `Reveal` 9628 · `FoldCard` 9649 · `PnlCalendar` 24822

## Trading
Notes: [[notes/trading]]

`TradeQuickLog` 4526 · `AnChart` 9250 · `PnlAnalysis` 9379 · `CoinRing` 9563 · `PairBox` 9699 · `SideChip` 9710 · `Shot` 9845 · `ShotView` 9859 · `JrRow` 9908 · `TradeSheet` 9914 · `TradeView` 10166 · `IdxBreakdown` 10258 · `DepositBox` 10305 · `TradeJournal` 10356 · `TradeTracker` 16145

## Money flow, goals, debts
Notes: [[notes/money-flow-goals]]

`SecHead` 4871 · `InsFold` 4885 · `Debts` 4988 · `SubPick` 5187 · `Subs` 5198 · `GoalRing` 6317 · `GoalBar` 6331 · `SplitBar` 6349 · `ProjChart` 6993 · `RulePop` 7548 · `InsB` 24820

## Weekly expenses
Notes: [[notes/weekly-plans]]

`WeekPlans` 4922 · `WeekendFund` 5536 · `WeekBox` 6237 · `WeekPin` 6257

## Test data
Notes: [[notes/dev-test-data]]

`CardFlask` 5902 · `PartTestPop` 5920 · `DayGrid` 6081 · `TestCfg` 6086 · `TradeTestCfg` 10595

## Calculators
Notes: [[notes/calculators]]

`PcStatus` 7715 · `QuoteChip` 7749 · `CalcUndo` 8330 · `PositionCalc` 8346 · `StockCalc` 8867

## Home widgets
Notes: [[notes/dashboard]]

`DgHead` 11268 · `DgChip` 11282 · `DgEmpty` 11300 · `DgAv` 11304 · `DgCat` 11310 · `DgLine` 11315 · `DgBars` 11345 · `DgSpendBars` 11362 · `DgRing` 11379 · `DgStat` 11396 · `DgFig` 11398 · `DgDots` 11405 · `DgStreakBody` 11436 · `DgBal` 11448 · `DgPnl` 11516 · `DgWin` 11572 · `DgCurve` 11621 · `DgCal` 11664 · `DgYear` 11700 · `DgNames` 11723 · `DgRecent` 11764 · `DgPrices` 11850 · `DgStreak` 11899 · `DgToday` 11927 · `DgSides` 11958 · `DgActs` 12028 · `DgFToday` 12056 · `DgFMonth` 12108 · `DgFWeek` 12139 · `DgFCal` 12175 · `DgFCats` 12210 · `DgFRecent` 12253 · `DgFGoals` 12285 · `DgFDebts` 12323 · `DgFYear` 12353 · `DgFIncome` 12375 · `DgArc` 13086 · `DgHBars` 13096 · `DgHWeekRings` 13109 · `DgHScore` 13123 · `DgHRings` 13154 · `DgHSteps` 13188 · `DgHHeat` 13213 · `DgHNext` 13252 · `DgHTodo` 13299 · `DgHShop` 13329 · `DgHWeight` 13356 · `DgHFuel` 13380 · `DgHBmi` 13401 · `DgHGym` 13424 · `DgMedal` 13502 · `DgHAwards` 13511 · `DgHVision` 13550 · `DgHProj` 14348 · `DgHQuote` 14423 · `DashWidget` 14575 · `DgStack` 14594 · `DgGallery` 14784 · `DgPresets` 14915 · `HomeDash` 15609

## Money exchanger
Notes: [[notes/exchanger]]

`DgFx` 12410 · `FxRoll` 15132 · `CalcPad` 15240 · `FxDoor` 15303 · `Exchanger` 15328

## Time plan
Notes: [[notes/time-plan]]

`TpFig` 12644 · `TpRows` 12651 · `DgPlan` 12678 · `TimePlan` 12718

## Worth it
Notes: [[notes/worth-it]]

`WiStrip` 12929 · `WorthIt` 12940

## Health
Notes: [[notes/health]]

`HlGoalMark` 14306 · `HlNum` 18845 · `HlRings` 18866 · `HlMini` 18886 · `HlTodos` 18951 · `HlShopAdd` 19048 · `HlShopName` 19061 · `HlShop` 19068 · `ColorPick` 19149 · `HlSlide` 19222 · `TimeField` 19287 · `HlLibEdit` 19348 · `HlWeek` 19379 · `HlClsAll` 19862 · `HlReveal` 20021 · `HlOpenWith` 20039 · `HlLesItem` 20063 · `RichBox` 20157 · `HlLesson` 20327 · `HlClsNotes` 20384 · `HlAsg` 20913 · `HlAsgScanSheet` 21251 · `HlAsgRow` 21335 · `HlAsgList` 21367 · `HlHeads` 21448 · `HlScanSheet` 21985 · `HlSleepLog` 22099 · `HlMonthTip` 22183 · `HlActivity` 22199 · `HlBody` 22503 · `HlWeightChart` 22559 · `HlDiet` 22592 · `HlNumLive` 22673 · `HlGym` 22688 · `HlBoard` 22826 · `HlLine` 23026 · `HlDate` 23034 · `HlPickRow` 23062 · `HlRange` 23068 · `HlScene` 23073 · `HlProject` 23127 · `HlProjects` 23206 · `CardArrange` 23290 · `HlWrapped` 23487 · `HealthApp` 23758

## The Mac shell (electron/main.cjs)
Notes: [[notes/shell]]

`freeName` 61 · `exportSide` 67 · `keepBackup` 81 · `backupInfo` 95 · `exportDirs` 104 · `exportAge` 105 · `exportOlds` 112 · `exportClean` 126 · `fileFind` 159 · `noteOpen` 187 · `noteReveal` 214 · `noteFile` 238 · `noteApps` 245 · `noteOpenWith` 269 · `dueNotify` 281 · `dueAI` 302 · `phoneRead` 314 · `run` 335 · `ocrSkewOf` 403 · `ocrSkewLong` 426 · `ocrSkew` 432 · `ocrStraight` 438 · `ocrBmp` 452 · `ocrRead` 472 · `hasData` 496 · `gfxHome` 521 · `gfxHasCache` 530 · `gfxCold` 531 · `gfxPrimed` 538 · `packAiCache` 571 · `loadAiCache` 572 · `saveAiCache` 587 · `startAi` 594 · `aiPick` 612 · `warmAi` 641 · `askJson` 672 · `fetchRates` 673 · `tvScan` 696 · `tvPick` 701 · `priceText` 732 · `readQuote` 740 · `fetchFxTable` 775 · `fetchFxLive` 789 · `fetchQuote` 828 · `createWindow` 837

## Sections of App.jsx, in order
Its own banners. The stylesheet is one template near the end: liquid glass, Home and the rest of the look are there.

- 100 Light mode (13 October 2026: "make light mode version, can be toggled on and off in settings")
- 491 a copy a day (13 October 2026)
- 566 warm-up: the screens he has opened before are drawn once more, all but invisibly, under the opening screen
- 695 after the opening: the screens there was no time for under it
- 835 first launch: the graphics programs are built before anything moves
- 1000 first launch: the panels before an app are gone through once, behind the backdrop
- 1447 undo for a delete (13 October 2026)
- 2076 the crocodile logo: the original artwork, background removed (192×179, own palette)
- 2440 the trading coin: a 3D Bitcoin coin for the selections panel
- 2598 forex: the currency die
- 2618 Indonesian stocks: the IDX globe
- 5679 test data: the generator
- 5807 test data: end of the generator
- 6030 test-data settings: the developer options (a double click on "Add test data")
- 6466 the monthly spending rule: end of the sums
- 6739 month-end projection: the maths
- 6982 month-end projection: end of the maths
- 7141 TRADING PnL TRACKER
- 7382 crypto tracker: currencies
- 7682 live prices: the latest price of the coin or stock typed in a calculator
- 7760 position calculator: the maths
- 7901 forex calculator: the maths (8 October 2026)
- 7979 position calculator: the pop-up
- 8724 stock calculator (IDX/IHSG): the maths
- 8848 stock calculator (IDX/IHSG): the pop-up
- 9210 trading side: PnL analysis, the first card under the calendar (after Bybit's P&L analysis page)
- 9717 pictures on a trade (crypto journal)
- 9870 trading journal (crypto day panel)
- 10716 Home: the dashboard of every side (20 October 2026)
- 10890 the board's arithmetic: places in cells, never in pixels
- 11049 the widgets' figures
- 11205 what each side's widgets read, worked out once per change of its figures
- 11234 fitting a widget's pieces into its room
- 11267 the widgets' parts
- 11447 the trading widgets
- 12055 the finance widgets
- 15767 moving and resizing: the page is written to directly while the pointer moves
- 15927 the other edits: each saved at once
- 16190 currency, exchange rates and the calculator's last levels: kept apart from the trades
- 16282 data: load once, then every change is written in order
- 16405 header year: the digits flicker from the normal font into the pixel font when the panel opens
- 16416 year stack: one scroll step per year
- 16474 month title flicker: the same one as the finance side
- 16497 the selected day and its trades
- 16554 chart pop-up: its own month / year, so browsing in it never moves the panel behind
- 16636 PnL analysis: its time frame, and the balance that its percentage and asset charts stand on
- 16674 the month in detail: coins, sides, best and worst trade
- 16693 wrapped: a year or a month looked back on, in the finance side's own pop-up
- 16804 backup: export / import the trades
- 16866 test data: adds to what's there; every generated trade carries test: true so it can be removed again
- 17167 performance: win rate, verdict and the numbers behind it
- 17269 coins: what each one made or lost this month
- 17311 CHART
- 17473 wrapped: the pop-up
- 18236 health: the maths (tools/health-test.mjs reads everything from here to "the maths end")
- 18334 health: the maths end
- 18774 health: what the page shows, worked out from the data
- 18864 health: the rings (Apple's, in this app's colours): steps outside, kcal moved, to-dos inside
- 21979 health: reading a timetable end
- 23265 health: the page
- 23918 everything a card can change, as one ref: the cards are memo'd and redraw only when what they show changes
- 24337 what the page shows
- 24423 backup
- 25199 backup: export / import the whole dataset
- 25300 test data (for trying the app out)
- 25703 recap ("wrapped") for a month or a year
- 25873 year stack: one scroll step per year
- 26464 categories
- 26594 chart pop-up: its own month / year
- 26646 ghost .000 helper
- 26697 weekly expense chart
- 26979 money flow (sankey)
- 26992 insights
- 27447 money efficiency score
- 27681 how the score is worked out (the number in the ring, pressed)
- 27796 month-end projection (money flow, between the efficiency score and the insights)
- 27995 test-data settings pop-up
- 27996 recap modal
- 28308 insights drop-down (inside money flow)
- 28370 goals
- 28518 dot add/remove animation
- 28542 CHART
- 28804 launch card (3D tilt + cursor light)
- 28949 open app panel: FLOW splash at app start, and again whenever the footer logo is pressed
- 29499 liquid glass surfaces
- 29584 trading panel (work in progress)
- 30006 greeting (card -> year)
- 30029 year opening animation
- 30168 year stack
- 30199 launch screen
- 30281 stage: wallet (phase 1) -> card (phase 2)
- 30474 Arena lambskin holder
- 30549 python holder
- 30593 card faces
- 30730 selections panel: the trading coin
- 30905 trading selection: the IDX globe (Indonesian stocks)
- 30948 metal cards
- 31016 leather card holder
- 32016 open app panel
- 32073 warm-up (see the top of the file): filed screens drawn for a few frames, all but invisibly
- 33336 LIQUID GLASS (12 October 2026)
- 33472 HOME: the trading dashboard (20 October 2026)
- 34636 projects and quotes (31 December 2026): the moving pictures, what stands on them, the Projects card
