# Code map

Back to [[HOME]] · Made by `tools/vault/codemap.mjs`, run by `npm run check`: **don't edit by hand**. The numbers are lines of `src/App.jsx` (or `electron/main.cjs`) at the last check: read the file at that line instead of searching it. A file edited since the last check may have moved by a few lines.

## Key tables and helpers
`store` 379 · `rawStore` 333 · `flowEl` 281 · `ld` 127 · `toLight` 164 · `lightCss` 310 · `LIGHT_EXTRA` 1322 · `PAGE_BG` 1287 · `TILE` 1781 · `LG_LENS` 149 · `GLASS_KEY` 134 · `glassK` 137 · `THEME_KEY` 113 · `migrateSpending` 1634 · `migrateIncomes` 1688 · `MAX_AMOUNT` 1613 · `fmt` 25320 · `fmtLive` 25341 · `liveText` 1250 · `curBody` 7398 · `curLive` 7406 · `sanitizeAmount` 2729 · `grp` 7799 · `SHOT_KEYS` 7185 · `CARD_TINT` 9648 · `DG_W` 10756 · `DG_SIZE` 10747 · `DGH` 11244 · `dgPlan` 11251 · `dgRoom` 11246 · `dgRows` 11263 · `projectMonth` 6814 · `useCmds` 1545 · `openCtx` 1491 · `warmWhenIdle` 610 · `warmFonts` 1211 · `YEARS` 16380 · `hlReadTimetable` 21926 · `hlAsgReadMany` 20779 · `CROC_LOGO` 2077

## Shared pieces (every side)
Notes: [[notes/style]]

`BkTip` 533 · `Linger` 555 · `CountNum` 1831 · `Num` 1843 · `CurrencyRoll` 1960 · `DigitRoll` 1973 · `InfoTip` 2281 · `FinShotRows` 4296 · `FinShotSheet` 4359 · `PlusIcon` 7130 · `MinusIcon` 7136 · `CurRoll` 7423 · `SlideSeg` 7440 · `Pick` 7471 · `Scn` 14209 · `ScnSwap` 14279

## Undo
Notes: [[notes/data-export-undo]]

`UndoNote` 1458

## Navigation and settings
Notes: [[notes/navigation-settings]]

`CtxMenu` 1497 · `CmdBar` 1550 · `Kb` 3946 · `SideNav` 4666 · `HamburgerIcon` 6627 · `ThemeSwitch` 8054 · `GlassSlider` 8070 · `SetSay` 8113 · `SetGroup` 8130 · `KbFold` 8142 · `XcleanNote` 8217 · `SettingsPop` 8230 · `SetDo` 8294 · `SetNum` 8300

## Charts
Notes: [[notes/charts]]

`GhostLine` 1930 · `CmpButton` 1938 · `RangePop` 5375 · `HoverSlot` 6216 · `GlassTip` 6223

## Panels before an app
Notes: [[notes/stage]]

`SimChip` 1987 · `CardPattern` 2021 · `CrocLogo` 2078 · `CardFace` 2319 · `PuzzleBody` 2337 · `ArenaSkin` 2364 · `ArenaBody` 2372 · `Chevron` 2403 · `PythonBody` 2410 · `CoinFace` 2577 · `BtcCoin` 2586 · `FxDie` 2607 · `IdxGlobe` 2698 · `RollWord` 3588 · `HlRings3D` 24722 · `FaWallet` 24760 · `FaCoin` 24774 · `FaGlobe` 24785 · `FaDie` 24796 · `FootLogo` 24808

## Accounts
Notes: [[notes/accounts]]

`AvBack` 2231 · `Avatar` 2235 · `AccountGate` 3632

## Logging on the finance side
Notes: [[notes/finance-day]]

`TrashIcon` 2714 · `AmountField` 2792 · `NoteFold` 3055 · `PartLines` 3202 · `QlDate` 3970 · `QuickLog` 4384 · `RowAmt` 4911

## Split bill
Notes: [[notes/split-bill]]

`SplitFold` 3092 · `BillRate` 3367 · `BillSplit` 3376

## Year and month panels, wrapped
Notes: [[notes/year-month-panels]]

`PxCount` 3273 · `PxFig` 3274 · `WrHeroNum` 3303 · `WrList` 5662 · `CatTitleReel` 6652 · `CatReel` 7108 · `Reveal` 9630 · `FoldCard` 9651 · `PnlCalendar` 25117

## Trading
Notes: [[notes/trading]]

`TradeQuickLog` 4526 · `AnChart` 9252 · `PnlAnalysis` 9381 · `CoinRing` 9565 · `PairBox` 9701 · `SideChip` 9712 · `Shot` 9847 · `ShotView` 9861 · `JrRow` 9910 · `TradeSheet` 9916 · `TradeView` 10168 · `IdxBreakdown` 10260 · `DepositBox` 10307 · `TradeJournal` 10358 · `TradeTracker` 16147

## Money flow, goals, debts
Notes: [[notes/money-flow-goals]]

`SecHead` 4872 · `InsFold` 4886 · `Debts` 4989 · `SubPick` 5188 · `Subs` 5199 · `GoalRing` 6318 · `GoalBar` 6332 · `SplitBar` 6350 · `ProjChart` 6994 · `RulePop` 7549 · `InsB` 24825

## Weekly expenses
Notes: [[notes/weekly-plans]]

`WeekPlans` 4923 · `WeekendFund` 5537 · `WeekBox` 6238 · `WeekPin` 6258

## Test data
Notes: [[notes/dev-test-data]]

`CardFlask` 5903 · `PartTestPop` 5921 · `DayGrid` 6082 · `TestCfg` 6087 · `TradeTestCfg` 10597

## Calculators
Notes: [[notes/calculators]]

`PcStatus` 7716 · `QuoteChip` 7750 · `CalcUndo` 8332 · `PositionCalc` 8348 · `StockCalc` 8869

## Home widgets
Notes: [[notes/dashboard]]

`DgHead` 11270 · `DgChip` 11284 · `DgEmpty` 11302 · `DgAv` 11306 · `DgCat` 11312 · `DgLine` 11317 · `DgBars` 11347 · `DgSpendBars` 11364 · `DgRing` 11381 · `DgStat` 11398 · `DgFig` 11400 · `DgDots` 11407 · `DgStreakBody` 11438 · `DgBal` 11450 · `DgPnl` 11518 · `DgWin` 11574 · `DgCurve` 11623 · `DgCal` 11666 · `DgYear` 11702 · `DgNames` 11725 · `DgRecent` 11766 · `DgPrices` 11852 · `DgStreak` 11901 · `DgToday` 11929 · `DgSides` 11960 · `DgActs` 12030 · `DgFToday` 12058 · `DgFMonth` 12110 · `DgFWeek` 12141 · `DgFCal` 12177 · `DgFCats` 12212 · `DgFRecent` 12255 · `DgFGoals` 12287 · `DgFDebts` 12325 · `DgFYear` 12355 · `DgFIncome` 12377 · `DgArc` 13088 · `DgHBars` 13098 · `DgHWeekRings` 13111 · `DgHScore` 13125 · `DgHRings` 13156 · `DgHSteps` 13190 · `DgHHeat` 13215 · `DgHNext` 13254 · `DgHTodo` 13301 · `DgHShop` 13331 · `DgHWeight` 13358 · `DgHFuel` 13382 · `DgHBmi` 13403 · `DgHGym` 13426 · `DgMedal` 13504 · `DgHAwards` 13513 · `DgHVision` 13552 · `DgHProj` 14350 · `DgHQuote` 14425 · `DashWidget` 14577 · `DgStack` 14596 · `DgGallery` 14786 · `DgPresets` 14917 · `HomeDash` 15611

## Money exchanger
Notes: [[notes/exchanger]]

`DgFx` 12412 · `FxRoll` 15134 · `CalcPad` 15242 · `FxDoor` 15305 · `Exchanger` 15330

## Time plan
Notes: [[notes/time-plan]]

`TpFig` 12646 · `TpRows` 12653 · `DgPlan` 12680 · `TimePlan` 12720

## Worth it
Notes: [[notes/worth-it]]

`WiStrip` 12931 · `WorthIt` 12942

## Health
Notes: [[notes/health]]

`HlGoalMark` 14308 · `HlNum` 18848 · `HlRings` 18869 · `HlMini` 18889 · `HlTodos` 18954 · `HlShopAdd` 19051 · `HlShopName` 19064 · `HlShop` 19071 · `ColorPick` 19152 · `HlSlide` 19225 · `TimeField` 19290 · `HlLibEdit` 19351 · `HlWeek` 19382 · `HlClsAll` 19865 · `HlReveal` 20024 · `HlOpenWith` 20042 · `HlLesItem` 20066 · `RichBox` 20160 · `HlLesson` 20330 · `HlClsNotes` 20387 · `HlAsg` 20916 · `HlAsgScanSheet` 21254 · `HlAsgRow` 21338 · `HlAsgList` 21370 · `HlHeads` 21451 · `HlScanSheet` 21988 · `HlSleepLog` 22102 · `HlMonthTip` 22186 · `HlActivity` 22202 · `HlBody` 22506 · `HlWeightChart` 22562 · `HlDiet` 22595 · `HlNumLive` 22676 · `HlGym` 22691 · `HlBoard` 22829 · `HlLine` 23029 · `HlDate` 23037 · `HlPickRow` 23065 · `HlRange` 23071 · `HlScene` 23076 · `HlProject` 23130 · `HlProjects` 23209 · `CardArrange` 23293 · `HlWrapped` 23490 · `HealthApp` 23761

## Claude helper
Notes: [[notes/claude-helper]]

`AskClaude` 24992 · `AskKey` 25091

## The Mac shell (electron/main.cjs)
Notes: [[notes/shell]]

`freeName` 62 · `exportSide` 68 · `keepBackup` 82 · `backupInfo` 96 · `exportDirs` 105 · `exportAge` 106 · `exportOlds` 113 · `exportClean` 127 · `fileFind` 160 · `noteOpen` 188 · `noteReveal` 215 · `noteFile` 239 · `noteApps` 246 · `noteOpenWith` 270 · `dueNotify` 282 · `dueAI` 303 · `phoneRead` 315 · `run` 336 · `ocrSkewOf` 404 · `ocrSkewLong` 427 · `ocrSkew` 433 · `ocrStraight` 439 · `ocrBmp` 453 · `ocrRead` 473 · `hasData` 497 · `gfxHome` 522 · `gfxHasCache` 531 · `gfxCold` 532 · `gfxPrimed` 539 · `packAiCache` 572 · `loadAiCache` 573 · `saveAiCache` 588 · `startAi` 595 · `aiPick` 613 · `warmAi` 642 · `askJson` 673 · `fetchRates` 674 · `askFile` 692 · `askReady` 693 · `askKeep` 694 · `askForget` 702 · `askSend` 703 · `askDictate` 716 · `tvScan` 729 · `tvPick` 734 · `priceText` 765 · `readQuote` 773 · `fetchFxTable` 808 · `fetchFxLive` 822 · `fetchQuote` 861 · `createWindow` 870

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
- 5680 test data: the generator
- 5808 test data: end of the generator
- 6031 test-data settings: the developer options (a double click on "Add test data")
- 6467 the monthly spending rule: end of the sums
- 6740 month-end projection: the maths
- 6983 month-end projection: end of the maths
- 7142 TRADING PnL TRACKER
- 7383 crypto tracker: currencies
- 7683 live prices: the latest price of the coin or stock typed in a calculator
- 7761 position calculator: the maths
- 7902 forex calculator: the maths (8 October 2026)
- 7980 position calculator: the pop-up
- 8726 stock calculator (IDX/IHSG): the maths
- 8850 stock calculator (IDX/IHSG): the pop-up
- 9212 trading side: PnL analysis, the first card under the calendar (after Bybit's P&L analysis page)
- 9719 pictures on a trade (crypto journal)
- 9872 trading journal (crypto day panel)
- 10718 Home: the dashboard of every side (20 October 2026)
- 10892 the board's arithmetic: places in cells, never in pixels
- 11051 the widgets' figures
- 11207 what each side's widgets read, worked out once per change of its figures
- 11236 fitting a widget's pieces into its room
- 11269 the widgets' parts
- 11449 the trading widgets
- 12057 the finance widgets
- 15769 moving and resizing: the page is written to directly while the pointer moves
- 15929 the other edits: each saved at once
- 16193 currency, exchange rates and the calculator's last levels: kept apart from the trades
- 16285 data: load once, then every change is written in order
- 16408 header year: the digits flicker from the normal font into the pixel font when the panel opens
- 16419 year stack: one scroll step per year
- 16477 month title flicker: the same one as the finance side
- 16500 the selected day and its trades
- 16557 chart pop-up: its own month / year, so browsing in it never moves the panel behind
- 16639 PnL analysis: its time frame, and the balance that its percentage and asset charts stand on
- 16677 the month in detail: coins, sides, best and worst trade
- 16696 wrapped: a year or a month looked back on, in the finance side's own pop-up
- 16807 backup: export / import the trades
- 16869 test data: adds to what's there; every generated trade carries test: true so it can be removed again
- 17170 performance: win rate, verdict and the numbers behind it
- 17272 coins: what each one made or lost this month
- 17314 CHART
- 17476 wrapped: the pop-up
- 18239 health: the maths (tools/health-test.mjs reads everything from here to "the maths end")
- 18337 health: the maths end
- 18777 health: what the page shows, worked out from the data
- 18867 health: the rings (Apple's, in this app's colours): steps outside, kcal moved, to-dos inside
- 21982 health: reading a timetable end
- 23268 health: the page
- 23923 everything a card can change, as one ref: the cards are memo'd and redraw only when what they show changes
- 24342 what the page shows
- 24428 backup
- 25507 backup: export / import the whole dataset
- 25608 test data (for trying the app out)
- 26011 recap ("wrapped") for a month or a year
- 26181 year stack: one scroll step per year
- 26772 categories
- 26902 chart pop-up: its own month / year
- 26954 ghost .000 helper
- 27005 weekly expense chart
- 27287 money flow (sankey)
- 27300 insights
- 27755 money efficiency score
- 27989 how the score is worked out (the number in the ring, pressed)
- 28104 month-end projection (money flow, between the efficiency score and the insights)
- 28303 test-data settings pop-up
- 28304 recap modal
- 28616 insights drop-down (inside money flow)
- 28678 goals
- 28826 dot add/remove animation
- 28850 CHART
- 29112 launch card (3D tilt + cursor light)
- 29257 open app panel: FLOW splash at app start, and again whenever the footer logo is pressed
- 29807 liquid glass surfaces
- 29892 trading panel (work in progress)
- 30314 greeting (card -> year)
- 30337 year opening animation
- 30476 year stack
- 30507 launch screen
- 30589 stage: wallet (phase 1) -> card (phase 2)
- 30782 Arena lambskin holder
- 30857 python holder
- 30901 card faces
- 31038 selections panel: the trading coin
- 31213 trading selection: the IDX globe (Indonesian stocks)
- 31256 metal cards
- 31324 leather card holder
- 32373 open app panel
- 32430 warm-up (see the top of the file): filed screens drawn for a few frames, all but invisibly
- 33693 LIQUID GLASS (12 October 2026)
- 33829 HOME: the trading dashboard (20 October 2026)
- 34993 projects and quotes (31 December 2026): the moving pictures, what stands on them, the Projects card
