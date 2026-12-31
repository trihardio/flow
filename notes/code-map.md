# Code map

Back to [[HOME]] · Made by `tools/vault/codemap.mjs`, run by `npm run check`: **don't edit by hand**. The numbers are lines of `src/App.jsx` (or `electron/main.cjs`) at the last check: read the file at that line instead of searching it. A file edited since the last check may have moved by a few lines.

## Key tables and helpers
`store` 379 · `rawStore` 333 · `flowEl` 281 · `ld` 127 · `toLight` 164 · `lightCss` 310 · `LIGHT_EXTRA` 1322 · `PAGE_BG` 1287 · `TILE` 1781 · `LG_LENS` 149 · `GLASS_KEY` 134 · `glassK` 137 · `THEME_KEY` 113 · `migrateSpending` 1634 · `migrateIncomes` 1688 · `MAX_AMOUNT` 1613 · `fmt` 24288 · `fmtLive` 24309 · `liveText` 1250 · `curBody` 7197 · `curLive` 7205 · `sanitizeAmount` 2729 · `grp` 7598 · `SHOT_KEYS` 6984 · `CARD_TINT` 9446 · `DG_W` 10554 · `DG_SIZE` 10545 · `DGH` 11025 · `dgPlan` 11032 · `dgRoom` 11027 · `dgRows` 11044 · `projectMonth` 6613 · `useCmds` 1545 · `openCtx` 1491 · `warmWhenIdle` 610 · `warmFonts` 1211 · `YEARS` 15767 · `hlReadTimetable` 21220 · `hlAsgReadMany` 20094 · `CROC_LOGO` 2077

## Shared pieces (every side)
Notes: [[notes/style]]

`BkTip` 533 · `Linger` 555 · `CountNum` 1831 · `Num` 1843 · `CurrencyRoll` 1960 · `DigitRoll` 1973 · `InfoTip` 2281 · `FinShotRows` 4096 · `FinShotSheet` 4159 · `PlusIcon` 6929 · `MinusIcon` 6935 · `CurRoll` 7222 · `SlideSeg` 7239 · `Pick` 7270 · `Scn` 13639 · `ScnSwap` 13709

## Undo
Notes: [[notes/data-export-undo]]

`UndoNote` 1458

## Navigation and settings
Notes: [[notes/navigation-settings]]

`CtxMenu` 1497 · `CmdBar` 1550 · `Kb` 3946 · `SideNav` 4466 · `HamburgerIcon` 6426 · `ThemeSwitch` 7853 · `GlassSlider` 7869 · `SetSay` 7912 · `SetGroup` 7929 · `KbFold` 7941 · `XcleanNote` 8016 · `SettingsPop` 8029 · `SetDo` 8092 · `SetNum` 8098

## Charts
Notes: [[notes/charts]]

`GhostLine` 1930 · `CmpButton` 1938 · `RangePop` 5174 · `HoverSlot` 6015 · `GlassTip` 6022

## Panels before an app
Notes: [[notes/stage]]

`SimChip` 1987 · `CardPattern` 2021 · `CrocLogo` 2078 · `CardFace` 2319 · `PuzzleBody` 2337 · `ArenaSkin` 2364 · `ArenaBody` 2372 · `Chevron` 2403 · `PythonBody` 2410 · `CoinFace` 2577 · `BtcCoin` 2586 · `FxDie` 2607 · `IdxGlobe` 2698 · `RollWord` 3588 · `HlRings3D` 23980 · `FaWallet` 24018 · `FaCoin` 24032 · `FaGlobe` 24043 · `FaDie` 24054 · `FootLogo` 24066

## Accounts
Notes: [[notes/accounts]]

`AvBack` 2231 · `Avatar` 2235 · `AccountGate` 3632

## Logging on the finance side
Notes: [[notes/finance-day]]

`TrashIcon` 2714 · `AmountField` 2792 · `NoteFold` 3055 · `PartLines` 3202 · `QlDate` 3970 · `QuickLog` 4184 · `RowAmt` 4710

## Split bill
Notes: [[notes/split-bill]]

`SplitFold` 3092 · `BillRate` 3367 · `BillSplit` 3376

## Year and month panels, wrapped
Notes: [[notes/year-month-panels]]

`PxCount` 3273 · `PxFig` 3274 · `WrHeroNum` 3303 · `WrList` 5461 · `CatTitleReel` 6451 · `CatReel` 6907 · `Reveal` 9428 · `FoldCard` 9449 · `PnlCalendar` 24085

## Trading
Notes: [[notes/trading]]

`TradeQuickLog` 4326 · `AnChart` 9050 · `PnlAnalysis` 9179 · `CoinRing` 9363 · `PairBox` 9499 · `SideChip` 9510 · `Shot` 9645 · `ShotView` 9659 · `JrRow` 9708 · `TradeSheet` 9714 · `TradeView` 9966 · `IdxBreakdown` 10058 · `DepositBox` 10105 · `TradeJournal` 10156 · `TradeTracker` 15535

## Money flow, goals, debts
Notes: [[notes/money-flow-goals]]

`SecHead` 4671 · `InsFold` 4685 · `Debts` 4788 · `SubPick` 4987 · `Subs` 4998 · `GoalRing` 6117 · `GoalBar` 6131 · `SplitBar` 6149 · `ProjChart` 6793 · `RulePop` 7348 · `InsB` 24083

## Weekly expenses
Notes: [[notes/weekly-plans]]

`WeekPlans` 4722 · `WeekendFund` 5336 · `WeekBox` 6037 · `WeekPin` 6057

## Test data
Notes: [[notes/dev-test-data]]

`CardFlask` 5702 · `PartTestPop` 5720 · `DayGrid` 5881 · `TestCfg` 5886 · `TradeTestCfg` 10395

## Calculators
Notes: [[notes/calculators]]

`PcStatus` 7515 · `QuoteChip` 7549 · `CalcUndo` 8130 · `PositionCalc` 8146 · `StockCalc` 8667

## Home widgets
Notes: [[notes/dashboard]]

`DgHead` 11051 · `DgChip` 11065 · `DgEmpty` 11083 · `DgAv` 11087 · `DgCat` 11093 · `DgLine` 11098 · `DgBars` 11128 · `DgSpendBars` 11145 · `DgRing` 11162 · `DgStat` 11179 · `DgFig` 11181 · `DgDots` 11188 · `DgStreakBody` 11219 · `DgBal` 11231 · `DgPnl` 11299 · `DgWin` 11355 · `DgCurve` 11404 · `DgCal` 11447 · `DgYear` 11483 · `DgNames` 11506 · `DgRecent` 11547 · `DgPrices` 11633 · `DgStreak` 11682 · `DgToday` 11710 · `DgSides` 11741 · `DgActs` 11811 · `DgFToday` 11839 · `DgFMonth` 11891 · `DgFWeek` 11922 · `DgFCal` 11958 · `DgFCats` 11993 · `DgFRecent` 12036 · `DgFGoals` 12068 · `DgFDebts` 12106 · `DgFYear` 12136 · `DgFIncome` 12158 · `DgArc` 12869 · `DgHBars` 12879 · `DgHWeekRings` 12892 · `DgHScore` 12906 · `DgHRings` 12937 · `DgHSteps` 12971 · `DgHHeat` 12996 · `DgHNext` 13035 · `DgHTodo` 13082 · `DgHShop` 13112 · `DgHWeight` 13139 · `DgHFuel` 13163 · `DgHBmi` 13184 · `DgHGym` 13207 · `DgMedal` 13285 · `DgHAwards` 13294 · `DgHVision` 13333 · `DgHProj` 13749 · `DgHQuote` 13807 · `DashWidget` 13965 · `DgStack` 13984 · `DgGallery` 14174 · `DgPresets` 14305 · `HomeDash` 14999

## Money exchanger
Notes: [[notes/exchanger]]

`DgFx` 12193 · `FxRoll` 14522 · `CalcPad` 14630 · `FxDoor` 14693 · `Exchanger` 14718

## Time plan
Notes: [[notes/time-plan]]

`TpFig` 12427 · `TpRows` 12434 · `DgPlan` 12461 · `TimePlan` 12501

## Worth it
Notes: [[notes/worth-it]]

`WiStrip` 12712 · `WorthIt` 12723

## Health
Notes: [[notes/health]]

`HlGoalMark` 13738 · `HlNum` 18178 · `HlRings` 18199 · `HlMini` 18219 · `HlTodos` 18284 · `HlShopAdd` 18381 · `HlShopName` 18394 · `HlShop` 18401 · `ColorPick` 18482 · `HlSlide` 18555 · `TimeField` 18620 · `HlLibEdit` 18681 · `HlWeek` 18712 · `HlClsAll` 19195 · `HlReveal` 19354 · `HlOpenWith` 19372 · `HlLesItem` 19396 · `RichBox` 19490 · `HlLesson` 19660 · `HlClsNotes` 19717 · `HlAsg` 20211 · `HlAsgScanSheet` 20549 · `HlAsgRow` 20633 · `HlAsgList` 20665 · `HlHeads` 20746 · `HlScanSheet` 21282 · `HlSleepLog` 21396 · `HlMonthTip` 21480 · `HlActivity` 21496 · `HlBody` 21800 · `HlWeightChart` 21856 · `HlDiet` 21889 · `HlNumLive` 21970 · `HlGym` 21985 · `HlBoard` 22123 · `HlLine` 22323 · `HlDate` 22331 · `HlPickRow` 22348 · `HlRange` 22354 · `HlScene` 22359 · `HlProject` 22410 · `HlProjects` 22478 · `CardArrange` 22559 · `HlWrapped` 22756 · `HealthApp` 23027

## The Mac shell (electron/main.cjs)
Notes: [[notes/shell]]

`freeName` 61 · `exportSide` 67 · `keepBackup` 81 · `backupInfo` 95 · `exportDirs` 104 · `exportAge` 105 · `exportOlds` 112 · `exportClean` 126 · `fileFind` 159 · `noteOpen` 187 · `noteReveal` 214 · `noteFile` 238 · `noteApps` 245 · `noteOpenWith` 269 · `dueNotify` 281 · `dueAI` 302 · `phoneRead` 314 · `run` 335 · `ocrSkewOf` 368 · `ocrSkewLong` 391 · `ocrSkew` 396 · `ocrStraight` 402 · `ocrBmp` 416 · `ocrRead` 436 · `hasData` 460 · `gfxHome` 485 · `gfxHasCache` 494 · `gfxCold` 495 · `gfxPrimed` 502 · `packAiCache` 535 · `loadAiCache` 536 · `saveAiCache` 551 · `startAi` 558 · `aiPick` 576 · `warmAi` 605 · `askJson` 636 · `fetchRates` 637 · `tvScan` 660 · `tvPick` 665 · `priceText` 696 · `readQuote` 704 · `fetchFxTable` 739 · `fetchFxLive` 753 · `fetchQuote` 792 · `createWindow` 801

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
- 5479 test data: the generator
- 5607 test data: end of the generator
- 5830 test-data settings: the developer options (a double click on "Add test data")
- 6266 the monthly spending rule: end of the sums
- 6539 month-end projection: the maths
- 6782 month-end projection: end of the maths
- 6941 TRADING PnL TRACKER
- 7182 crypto tracker: currencies
- 7482 live prices: the latest price of the coin or stock typed in a calculator
- 7560 position calculator: the maths
- 7701 forex calculator: the maths (8 October 2026)
- 7779 position calculator: the pop-up
- 8524 stock calculator (IDX/IHSG): the maths
- 8648 stock calculator (IDX/IHSG): the pop-up
- 9010 trading side: PnL analysis, the first card under the calendar (after Bybit's P&L analysis page)
- 9517 pictures on a trade (crypto journal)
- 9670 trading journal (crypto day panel)
- 10516 Home: the dashboard of every side (20 October 2026)
- 10690 the board's arithmetic: places in cells, never in pixels
- 10849 the widgets' figures
- 10988 what each side's widgets read, worked out once per change of its figures
- 11017 fitting a widget's pieces into its room
- 11050 the widgets' parts
- 11230 the trading widgets
- 11838 the finance widgets
- 15157 moving and resizing: the page is written to directly while the pointer moves
- 15317 the other edits: each saved at once
- 15580 currency, exchange rates and the calculator's last levels: kept apart from the trades
- 15672 data: load once, then every change is written in order
- 15795 header year: the digits flicker from the normal font into the pixel font when the panel opens
- 15806 year stack: one scroll step per year
- 15864 month title flicker: the same one as the finance side
- 15887 the selected day and its trades
- 15944 chart pop-up: its own month / year, so browsing in it never moves the panel behind
- 16026 PnL analysis: its time frame, and the balance that its percentage and asset charts stand on
- 16064 the month in detail: coins, sides, best and worst trade
- 16083 wrapped: a year or a month looked back on, in the finance side's own pop-up
- 16194 backup: export / import the trades
- 16256 test data: adds to what's there; every generated trade carries test: true so it can be removed again
- 16557 performance: win rate, verdict and the numbers behind it
- 16659 coins: what each one made or lost this month
- 16701 CHART
- 16863 wrapped: the pop-up
- 17626 health: the maths (tools/health-test.mjs reads everything from here to "the maths end")
- 17724 health: the maths end
- 18107 health: what the page shows, worked out from the data
- 18197 health: the rings (Apple's, in this app's colours): steps outside, kcal moved, to-dos inside
- 21276 health: reading a timetable end
- 22534 health: the page
- 23184 everything a card can change, as one ref: the cards are memo'd and redraw only when what they show changes
- 23603 what the page shows
- 23686 backup
- 24474 backup: export / import the whole dataset
- 24575 test data (for trying the app out)
- 24978 recap ("wrapped") for a month or a year
- 25148 year stack: one scroll step per year
- 25739 categories
- 25869 chart pop-up: its own month / year
- 25921 ghost .000 helper
- 25972 weekly expense chart
- 26254 money flow (sankey)
- 26267 insights
- 26722 money efficiency score
- 26956 how the score is worked out (the number in the ring, pressed)
- 27071 month-end projection (money flow, between the efficiency score and the insights)
- 27270 test-data settings pop-up
- 27271 recap modal
- 27583 insights drop-down (inside money flow)
- 27645 goals
- 27793 dot add/remove animation
- 27817 CHART
- 28079 launch card (3D tilt + cursor light)
- 28224 open app panel: FLOW splash at app start, and again whenever the footer logo is pressed
- 28774 liquid glass surfaces
- 28859 trading panel (work in progress)
- 29281 greeting (card -> year)
- 29304 year opening animation
- 29443 year stack
- 29474 launch screen
- 29556 stage: wallet (phase 1) -> card (phase 2)
- 29749 Arena lambskin holder
- 29824 python holder
- 29868 card faces
- 30005 selections panel: the trading coin
- 30180 trading selection: the IDX globe (Indonesian stocks)
- 30223 metal cards
- 30291 leather card holder
- 31291 open app panel
- 31348 warm-up (see the top of the file): filed screens drawn for a few frames, all but invisibly
- 32611 LIQUID GLASS (12 October 2026)
- 32747 HOME: the trading dashboard (20 October 2026)
- 33911 projects and quotes (31 December 2026): the moving pictures, what stands on them, the Projects card
