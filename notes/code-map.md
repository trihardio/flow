# Code map

Back to [[HOME]] · Made by `tools/vault/codemap.mjs`, run by `npm run check`: **don't edit by hand**. The numbers are lines of `src/App.jsx` (or `electron/main.cjs`) at the last check: read the file at that line instead of searching it. A file edited since the last check may have moved by a few lines.

## Key tables and helpers
`store` 379 · `rawStore` 333 · `flowEl` 281 · `ld` 127 · `toLight` 164 · `lightCss` 310 · `LIGHT_EXTRA` 1322 · `PAGE_BG` 1287 · `TILE` 1781 · `LG_LENS` 149 · `GLASS_KEY` 134 · `glassK` 137 · `THEME_KEY` 113 · `migrateSpending` 1634 · `migrateIncomes` 1688 · `MAX_AMOUNT` 1613 · `fmt` 23428 · `fmtLive` 23449 · `liveText` 1250 · `curBody` 7197 · `curLive` 7205 · `sanitizeAmount` 2729 · `grp` 7598 · `SHOT_KEYS` 6984 · `CARD_TINT` 9446 · `DG_W` 10554 · `DG_SIZE` 10545 · `DGH` 11021 · `dgPlan` 11028 · `dgRoom` 11023 · `dgRows` 11040 · `projectMonth` 6613 · `useCmds` 1545 · `openCtx` 1491 · `warmWhenIdle` 610 · `warmFonts` 1211 · `YEARS` 15276 · `hlReadTimetable` 20642 · `hlAsgReadMany` 19516 · `CROC_LOGO` 2077

## Shared pieces (every side)
Notes: [[notes/style]]

`BkTip` 533 · `Linger` 555 · `CountNum` 1831 · `Num` 1843 · `CurrencyRoll` 1960 · `DigitRoll` 1973 · `InfoTip` 2281 · `FinShotRows` 4096 · `FinShotSheet` 4159 · `PlusIcon` 6929 · `MinusIcon` 6935 · `CurRoll` 7222 · `SlideSeg` 7239 · `Pick` 7270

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

`SimChip` 1987 · `CardPattern` 2021 · `CrocLogo` 2078 · `CardFace` 2319 · `PuzzleBody` 2337 · `ArenaSkin` 2364 · `ArenaBody` 2372 · `Chevron` 2403 · `PythonBody` 2410 · `CoinFace` 2577 · `BtcCoin` 2586 · `FxDie` 2607 · `IdxGlobe` 2698 · `RollWord` 3588 · `HlRings3D` 23120 · `FaWallet` 23158 · `FaCoin` 23172 · `FaGlobe` 23183 · `FaDie` 23194 · `FootLogo` 23206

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

`PxCount` 3273 · `PxFig` 3274 · `WrHeroNum` 3303 · `WrList` 5461 · `CatTitleReel` 6451 · `CatReel` 6907 · `Reveal` 9428 · `FoldCard` 9449 · `PnlCalendar` 23225

## Trading
Notes: [[notes/trading]]

`TradeQuickLog` 4326 · `AnChart` 9050 · `PnlAnalysis` 9179 · `CoinRing` 9363 · `PairBox` 9499 · `SideChip` 9510 · `Shot` 9645 · `ShotView` 9659 · `JrRow` 9708 · `TradeSheet` 9714 · `TradeView` 9966 · `IdxBreakdown` 10058 · `DepositBox` 10105 · `TradeJournal` 10156 · `TradeTracker` 15044

## Money flow, goals, debts
Notes: [[notes/money-flow-goals]]

`SecHead` 4671 · `InsFold` 4685 · `Debts` 4788 · `SubPick` 4987 · `Subs` 4998 · `GoalRing` 6117 · `GoalBar` 6131 · `SplitBar` 6149 · `ProjChart` 6793 · `RulePop` 7348 · `InsB` 23223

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

`DgHead` 11047 · `DgChip` 11061 · `DgEmpty` 11079 · `DgAv` 11083 · `DgCat` 11089 · `DgLine` 11094 · `DgBars` 11124 · `DgSpendBars` 11141 · `DgRing` 11158 · `DgStat` 11175 · `DgFig` 11177 · `DgDots` 11184 · `DgStreakBody` 11215 · `DgBal` 11227 · `DgPnl` 11295 · `DgWin` 11351 · `DgCurve` 11400 · `DgCal` 11443 · `DgYear` 11479 · `DgNames` 11502 · `DgRecent` 11543 · `DgPrices` 11629 · `DgStreak` 11678 · `DgToday` 11706 · `DgSides` 11737 · `DgActs` 11807 · `DgFToday` 11835 · `DgFMonth` 11887 · `DgFWeek` 11918 · `DgFCal` 11954 · `DgFCats` 11989 · `DgFRecent` 12032 · `DgFGoals` 12064 · `DgFDebts` 12102 · `DgFYear` 12132 · `DgFIncome` 12154 · `DgArc` 12865 · `DgHBars` 12875 · `DgHWeekRings` 12888 · `DgHScore` 12902 · `DgHRings` 12933 · `DgHSteps` 12967 · `DgHHeat` 12992 · `DgHNext` 13031 · `DgHTodo` 13078 · `DgHShop` 13108 · `DgHWeight` 13135 · `DgHFuel` 13159 · `DgHBmi` 13180 · `DgHGym` 13203 · `DgMedal` 13281 · `DgHAwards` 13290 · `DgHVision` 13329 · `DashWidget` 13474 · `DgStack` 13493 · `DgGallery` 13683 · `DgPresets` 13814 · `HomeDash` 14508

## Money exchanger
Notes: [[notes/exchanger]]

`DgFx` 12189 · `FxRoll` 14031 · `CalcPad` 14139 · `FxDoor` 14202 · `Exchanger` 14227

## Time plan
Notes: [[notes/time-plan]]

`TpFig` 12423 · `TpRows` 12430 · `DgPlan` 12457 · `TimePlan` 12497

## Worth it
Notes: [[notes/worth-it]]

`WiStrip` 12708 · `WorthIt` 12719

## Health
Notes: [[notes/health]]

`HlNum` 17621 · `HlRings` 17642 · `HlMini` 17662 · `HlTodos` 17706 · `HlShopAdd` 17803 · `HlShopName` 17816 · `HlShop` 17823 · `ColorPick` 17904 · `HlSlide` 17977 · `TimeField` 18042 · `HlLibEdit` 18103 · `HlWeek` 18134 · `HlClsAll` 18617 · `HlReveal` 18776 · `HlOpenWith` 18794 · `HlLesItem` 18818 · `RichBox` 18912 · `HlLesson` 19082 · `HlClsNotes` 19139 · `HlAsg` 19633 · `HlAsgScanSheet` 19971 · `HlAsgRow` 20055 · `HlAsgList` 20087 · `HlHeads` 20168 · `HlScanSheet` 20704 · `HlSleepLog` 20818 · `HlMonthTip` 20902 · `HlActivity` 20918 · `HlBody` 21222 · `HlWeightChart` 21278 · `HlDiet` 21311 · `HlNumLive` 21392 · `HlGym` 21407 · `HlBoard` 21545 · `CardArrange` 21763 · `HlWrapped` 21960 · `HealthApp` 22231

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
- 10686 the board's arithmetic: places in cells, never in pixels
- 10845 the widgets' figures
- 10984 what each side's widgets read, worked out once per change of its figures
- 11013 fitting a widget's pieces into its room
- 11046 the widgets' parts
- 11226 the trading widgets
- 11834 the finance widgets
- 14666 moving and resizing: the page is written to directly while the pointer moves
- 14826 the other edits: each saved at once
- 15089 currency, exchange rates and the calculator's last levels: kept apart from the trades
- 15181 data: load once, then every change is written in order
- 15304 header year: the digits flicker from the normal font into the pixel font when the panel opens
- 15315 year stack: one scroll step per year
- 15373 month title flicker: the same one as the finance side
- 15396 the selected day and its trades
- 15453 chart pop-up: its own month / year, so browsing in it never moves the panel behind
- 15535 PnL analysis: its time frame, and the balance that its percentage and asset charts stand on
- 15573 the month in detail: coins, sides, best and worst trade
- 15592 wrapped: a year or a month looked back on, in the finance side's own pop-up
- 15703 backup: export / import the trades
- 15765 test data: adds to what's there; every generated trade carries test: true so it can be removed again
- 16066 performance: win rate, verdict and the numbers behind it
- 16168 coins: what each one made or lost this month
- 16210 CHART
- 16372 wrapped: the pop-up
- 17135 health: the maths (tools/health-test.mjs reads everything from here to "the maths end")
- 17233 health: the maths end
- 17550 health: what the page shows, worked out from the data
- 17640 health: the rings (Apple's, in this app's colours): steps outside, kcal moved, to-dos inside
- 20698 health: reading a timetable end
- 21738 health: the page
- 22372 everything a card can change, as one ref: the cards are memo'd and redraw only when what they show changes
- 22753 what the page shows
- 22831 backup
- 23614 backup: export / import the whole dataset
- 23715 test data (for trying the app out)
- 24118 recap ("wrapped") for a month or a year
- 24288 year stack: one scroll step per year
- 24879 categories
- 25009 chart pop-up: its own month / year
- 25061 ghost .000 helper
- 25112 weekly expense chart
- 25394 money flow (sankey)
- 25407 insights
- 25862 money efficiency score
- 26096 how the score is worked out (the number in the ring, pressed)
- 26211 month-end projection (money flow, between the efficiency score and the insights)
- 26410 test-data settings pop-up
- 26411 recap modal
- 26723 insights drop-down (inside money flow)
- 26785 goals
- 26933 dot add/remove animation
- 26957 CHART
- 27219 launch card (3D tilt + cursor light)
- 27364 open app panel: FLOW splash at app start, and again whenever the footer logo is pressed
- 27914 liquid glass surfaces
- 27999 trading panel (work in progress)
- 28421 greeting (card -> year)
- 28444 year opening animation
- 28583 year stack
- 28614 launch screen
- 28696 stage: wallet (phase 1) -> card (phase 2)
- 28889 Arena lambskin holder
- 28964 python holder
- 29008 card faces
- 29145 selections panel: the trading coin
- 29320 trading selection: the IDX globe (Indonesian stocks)
- 29363 metal cards
- 29431 leather card holder
- 30431 open app panel
- 30488 warm-up (see the top of the file): filed screens drawn for a few frames, all but invisibly
- 31751 LIQUID GLASS (12 October 2026)
- 31887 HOME: the trading dashboard (20 October 2026)
