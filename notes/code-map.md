# Code map

Back to [[HOME]] · Made by `tools/vault/codemap.mjs`, run by `npm run check`: **don't edit by hand**. The numbers are lines of `src/App.jsx` (or `electron/main.cjs`) at the last check: read the file at that line instead of searching it. A file edited since the last check may have moved by a few lines.

## Key tables and helpers
`store` 379 · `rawStore` 333 · `flowEl` 281 · `ld` 127 · `toLight` 164 · `lightCss` 310 · `LIGHT_EXTRA` 1322 · `PAGE_BG` 1287 · `TILE` 1781 · `LG_LENS` 149 · `GLASS_KEY` 134 · `glassK` 137 · `THEME_KEY` 113 · `migrateSpending` 1634 · `migrateIncomes` 1688 · `MAX_AMOUNT` 1613 · `fmt` 24871 · `fmtLive` 24892 · `liveText` 1250 · `curBody` 7257 · `curLive` 7265 · `sanitizeAmount` 2729 · `grp` 7658 · `SHOT_KEYS` 7044 · `CARD_TINT` 9506 · `DG_W` 10614 · `DG_SIZE` 10605 · `DGH` 11102 · `dgPlan` 11109 · `dgRoom` 11104 · `dgRows` 11121 · `projectMonth` 6673 · `useCmds` 1545 · `openCtx` 1491 · `warmWhenIdle` 610 · `warmFonts` 1211 · `YEARS` 16227 · `hlReadTimetable` 21772 · `hlAsgReadMany` 20625 · `CROC_LOGO` 2077

## Shared pieces (every side)
Notes: [[notes/style]]

`BkTip` 533 · `Linger` 555 · `CountNum` 1831 · `Num` 1843 · `CurrencyRoll` 1960 · `DigitRoll` 1973 · `InfoTip` 2281 · `FinShotRows` 4156 · `FinShotSheet` 4219 · `PlusIcon` 6989 · `MinusIcon` 6995 · `CurRoll` 7282 · `SlideSeg` 7299 · `Pick` 7330 · `Scn` 14067 · `ScnSwap` 14137

## Undo
Notes: [[notes/data-export-undo]]

`UndoNote` 1458

## Navigation and settings
Notes: [[notes/navigation-settings]]

`CtxMenu` 1497 · `CmdBar` 1550 · `Kb` 3946 · `SideNav` 4526 · `HamburgerIcon` 6486 · `ThemeSwitch` 7913 · `GlassSlider` 7929 · `SetSay` 7972 · `SetGroup` 7989 · `KbFold` 8001 · `XcleanNote` 8076 · `SettingsPop` 8089 · `SetDo` 8152 · `SetNum` 8158

## Charts
Notes: [[notes/charts]]

`GhostLine` 1930 · `CmpButton` 1938 · `RangePop` 5234 · `HoverSlot` 6075 · `GlassTip` 6082

## Panels before an app
Notes: [[notes/stage]]

`SimChip` 1987 · `CardPattern` 2021 · `CrocLogo` 2078 · `CardFace` 2319 · `PuzzleBody` 2337 · `ArenaSkin` 2364 · `ArenaBody` 2372 · `Chevron` 2403 · `PythonBody` 2410 · `CoinFace` 2577 · `BtcCoin` 2586 · `FxDie` 2607 · `IdxGlobe` 2698 · `RollWord` 3588 · `HlRings3D` 24563 · `FaWallet` 24601 · `FaCoin` 24615 · `FaGlobe` 24626 · `FaDie` 24637 · `FootLogo` 24649

## Accounts
Notes: [[notes/accounts]]

`AvBack` 2231 · `Avatar` 2235 · `AccountGate` 3632

## Logging on the finance side
Notes: [[notes/finance-day]]

`TrashIcon` 2714 · `AmountField` 2792 · `NoteFold` 3055 · `PartLines` 3202 · `QlDate` 3970 · `QuickLog` 4244 · `RowAmt` 4770

## Split bill
Notes: [[notes/split-bill]]

`SplitFold` 3092 · `BillRate` 3367 · `BillSplit` 3376

## Year and month panels, wrapped
Notes: [[notes/year-month-panels]]

`PxCount` 3273 · `PxFig` 3274 · `WrHeroNum` 3303 · `WrList` 5521 · `CatTitleReel` 6511 · `CatReel` 6967 · `Reveal` 9488 · `FoldCard` 9509 · `PnlCalendar` 24668

## Trading
Notes: [[notes/trading]]

`TradeQuickLog` 4386 · `AnChart` 9110 · `PnlAnalysis` 9239 · `CoinRing` 9423 · `PairBox` 9559 · `SideChip` 9570 · `Shot` 9705 · `ShotView` 9719 · `JrRow` 9768 · `TradeSheet` 9774 · `TradeView` 10026 · `IdxBreakdown` 10118 · `DepositBox` 10165 · `TradeJournal` 10216 · `TradeTracker` 15995

## Money flow, goals, debts
Notes: [[notes/money-flow-goals]]

`SecHead` 4731 · `InsFold` 4745 · `Debts` 4848 · `SubPick` 5047 · `Subs` 5058 · `GoalRing` 6177 · `GoalBar` 6191 · `SplitBar` 6209 · `ProjChart` 6853 · `RulePop` 7408 · `InsB` 24666

## Weekly expenses
Notes: [[notes/weekly-plans]]

`WeekPlans` 4782 · `WeekendFund` 5396 · `WeekBox` 6097 · `WeekPin` 6117

## Test data
Notes: [[notes/dev-test-data]]

`CardFlask` 5762 · `PartTestPop` 5780 · `DayGrid` 5941 · `TestCfg` 5946 · `TradeTestCfg` 10455

## Calculators
Notes: [[notes/calculators]]

`PcStatus` 7575 · `QuoteChip` 7609 · `CalcUndo` 8190 · `PositionCalc` 8206 · `StockCalc` 8727

## Home widgets
Notes: [[notes/dashboard]]

`DgHead` 11128 · `DgChip` 11142 · `DgEmpty` 11160 · `DgAv` 11164 · `DgCat` 11170 · `DgLine` 11175 · `DgBars` 11205 · `DgSpendBars` 11222 · `DgRing` 11239 · `DgStat` 11256 · `DgFig` 11258 · `DgDots` 11265 · `DgStreakBody` 11296 · `DgBal` 11308 · `DgPnl` 11376 · `DgWin` 11432 · `DgCurve` 11481 · `DgCal` 11524 · `DgYear` 11560 · `DgNames` 11583 · `DgRecent` 11624 · `DgPrices` 11710 · `DgStreak` 11759 · `DgToday` 11787 · `DgSides` 11818 · `DgActs` 11888 · `DgFToday` 11916 · `DgFMonth` 11968 · `DgFWeek` 11999 · `DgFCal` 12035 · `DgFCats` 12070 · `DgFRecent` 12113 · `DgFGoals` 12145 · `DgFDebts` 12183 · `DgFYear` 12213 · `DgFIncome` 12235 · `DgArc` 12946 · `DgHBars` 12956 · `DgHWeekRings` 12969 · `DgHScore` 12983 · `DgHRings` 13014 · `DgHSteps` 13048 · `DgHHeat` 13073 · `DgHNext` 13112 · `DgHTodo` 13159 · `DgHShop` 13189 · `DgHWeight` 13216 · `DgHFuel` 13240 · `DgHBmi` 13261 · `DgHGym` 13284 · `DgMedal` 13362 · `DgHAwards` 13371 · `DgHVision` 13410 · `DgHProj` 14198 · `DgHQuote` 14273 · `DashWidget` 14425 · `DgStack` 14444 · `DgGallery` 14634 · `DgPresets` 14765 · `HomeDash` 15459

## Money exchanger
Notes: [[notes/exchanger]]

`DgFx` 12270 · `FxRoll` 14982 · `CalcPad` 15090 · `FxDoor` 15153 · `Exchanger` 15178

## Time plan
Notes: [[notes/time-plan]]

`TpFig` 12504 · `TpRows` 12511 · `DgPlan` 12538 · `TimePlan` 12578

## Worth it
Notes: [[notes/worth-it]]

`WiStrip` 12789 · `WorthIt` 12800

## Health
Notes: [[notes/health]]

`HlGoalMark` 14166 · `HlNum` 18695 · `HlRings` 18716 · `HlMini` 18736 · `HlTodos` 18801 · `HlShopAdd` 18898 · `HlShopName` 18911 · `HlShop` 18918 · `ColorPick` 18999 · `HlSlide` 19072 · `TimeField` 19137 · `HlLibEdit` 19198 · `HlWeek` 19229 · `HlClsAll` 19712 · `HlReveal` 19871 · `HlOpenWith` 19889 · `HlLesItem` 19913 · `RichBox` 20007 · `HlLesson` 20177 · `HlClsNotes` 20234 · `HlAsg` 20762 · `HlAsgScanSheet` 21100 · `HlAsgRow` 21184 · `HlAsgList` 21216 · `HlHeads` 21297 · `HlScanSheet` 21834 · `HlSleepLog` 21948 · `HlMonthTip` 22032 · `HlActivity` 22048 · `HlBody` 22352 · `HlWeightChart` 22408 · `HlDiet` 22441 · `HlNumLive` 22522 · `HlGym` 22537 · `HlBoard` 22675 · `HlLine` 22875 · `HlDate` 22883 · `HlPickRow` 22911 · `HlRange` 22917 · `HlScene` 22922 · `HlProject` 22973 · `HlProjects` 23052 · `CardArrange` 23136 · `HlWrapped` 23333 · `HealthApp` 23604

## The Mac shell (electron/main.cjs)
Notes: [[notes/shell]]

`freeName` 61 · `exportSide` 67 · `keepBackup` 81 · `backupInfo` 95 · `exportDirs` 104 · `exportAge` 105 · `exportOlds` 112 · `exportClean` 126 · `fileFind` 159 · `noteOpen` 187 · `noteReveal` 214 · `noteFile` 238 · `noteApps` 245 · `noteOpenWith` 269 · `dueNotify` 281 · `dueAI` 302 · `phoneRead` 314 · `run` 335 · `ocrSkewOf` 402 · `ocrSkewLong` 425 · `ocrSkew` 431 · `ocrStraight` 437 · `ocrBmp` 451 · `ocrRead` 471 · `hasData` 495 · `gfxHome` 520 · `gfxHasCache` 529 · `gfxCold` 530 · `gfxPrimed` 537 · `packAiCache` 570 · `loadAiCache` 571 · `saveAiCache` 586 · `startAi` 593 · `aiPick` 611 · `warmAi` 640 · `askJson` 671 · `fetchRates` 672 · `tvScan` 695 · `tvPick` 700 · `priceText` 731 · `readQuote` 739 · `fetchFxTable` 774 · `fetchFxLive` 788 · `fetchQuote` 827 · `createWindow` 836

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
- 5539 test data: the generator
- 5667 test data: end of the generator
- 5890 test-data settings: the developer options (a double click on "Add test data")
- 6326 the monthly spending rule: end of the sums
- 6599 month-end projection: the maths
- 6842 month-end projection: end of the maths
- 7001 TRADING PnL TRACKER
- 7242 crypto tracker: currencies
- 7542 live prices: the latest price of the coin or stock typed in a calculator
- 7620 position calculator: the maths
- 7761 forex calculator: the maths (8 October 2026)
- 7839 position calculator: the pop-up
- 8584 stock calculator (IDX/IHSG): the maths
- 8708 stock calculator (IDX/IHSG): the pop-up
- 9070 trading side: PnL analysis, the first card under the calendar (after Bybit's P&L analysis page)
- 9577 pictures on a trade (crypto journal)
- 9730 trading journal (crypto day panel)
- 10576 Home: the dashboard of every side (20 October 2026)
- 10750 the board's arithmetic: places in cells, never in pixels
- 10909 the widgets' figures
- 11065 what each side's widgets read, worked out once per change of its figures
- 11094 fitting a widget's pieces into its room
- 11127 the widgets' parts
- 11307 the trading widgets
- 11915 the finance widgets
- 15617 moving and resizing: the page is written to directly while the pointer moves
- 15777 the other edits: each saved at once
- 16040 currency, exchange rates and the calculator's last levels: kept apart from the trades
- 16132 data: load once, then every change is written in order
- 16255 header year: the digits flicker from the normal font into the pixel font when the panel opens
- 16266 year stack: one scroll step per year
- 16324 month title flicker: the same one as the finance side
- 16347 the selected day and its trades
- 16404 chart pop-up: its own month / year, so browsing in it never moves the panel behind
- 16486 PnL analysis: its time frame, and the balance that its percentage and asset charts stand on
- 16524 the month in detail: coins, sides, best and worst trade
- 16543 wrapped: a year or a month looked back on, in the finance side's own pop-up
- 16654 backup: export / import the trades
- 16716 test data: adds to what's there; every generated trade carries test: true so it can be removed again
- 17017 performance: win rate, verdict and the numbers behind it
- 17119 coins: what each one made or lost this month
- 17161 CHART
- 17323 wrapped: the pop-up
- 18086 health: the maths (tools/health-test.mjs reads everything from here to "the maths end")
- 18184 health: the maths end
- 18624 health: what the page shows, worked out from the data
- 18714 health: the rings (Apple's, in this app's colours): steps outside, kcal moved, to-dos inside
- 21828 health: reading a timetable end
- 23111 health: the page
- 23764 everything a card can change, as one ref: the cards are memo'd and redraw only when what they show changes
- 24183 what the page shows
- 24269 backup
- 25045 backup: export / import the whole dataset
- 25146 test data (for trying the app out)
- 25549 recap ("wrapped") for a month or a year
- 25719 year stack: one scroll step per year
- 26310 categories
- 26440 chart pop-up: its own month / year
- 26492 ghost .000 helper
- 26543 weekly expense chart
- 26825 money flow (sankey)
- 26838 insights
- 27293 money efficiency score
- 27527 how the score is worked out (the number in the ring, pressed)
- 27642 month-end projection (money flow, between the efficiency score and the insights)
- 27841 test-data settings pop-up
- 27842 recap modal
- 28154 insights drop-down (inside money flow)
- 28216 goals
- 28364 dot add/remove animation
- 28388 CHART
- 28650 launch card (3D tilt + cursor light)
- 28795 open app panel: FLOW splash at app start, and again whenever the footer logo is pressed
- 29345 liquid glass surfaces
- 29430 trading panel (work in progress)
- 29852 greeting (card -> year)
- 29875 year opening animation
- 30014 year stack
- 30045 launch screen
- 30127 stage: wallet (phase 1) -> card (phase 2)
- 30320 Arena lambskin holder
- 30395 python holder
- 30439 card faces
- 30576 selections panel: the trading coin
- 30751 trading selection: the IDX globe (Indonesian stocks)
- 30794 metal cards
- 30862 leather card holder
- 31862 open app panel
- 31919 warm-up (see the top of the file): filed screens drawn for a few frames, all but invisibly
- 33182 LIQUID GLASS (12 October 2026)
- 33318 HOME: the trading dashboard (20 October 2026)
- 34482 projects and quotes (31 December 2026): the moving pictures, what stands on them, the Projects card
