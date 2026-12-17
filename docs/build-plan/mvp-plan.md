# QuarterMark MVP plan

Written 2026-12-17, **rewritten twice the same day.** For Jai and Dev, the
people building it.

> **Why it was rewritten.** The first version was a covenant parser with a
> dashboard; anyone can build an AI parser. It dropped forecasting and pushed
> industry benchmarking into a corner. The second version fixed that but built
> both too late, and led with a "your borrower mis-reported" example that
> casts the fund's own borrowers as unreliable without evidence. This version
> builds forecasting and industry benchmarking **first**, and drops that
> framing.

## The idea in one line

**Anyone can build the AI parser. QuarterMark is what happens after it:** it
forecasts each breach before it happens, compares each borrower with its
industry, stress-tests the whole book, and combines every warning into one
alert. Every number is checkable to the page.

## When the outstanding features get built

| Feature | Logic built | In the app |
|---|---|---|
| **Forecasting** (step-downs, cushion, trend, plan vs actual, equity cure) | **Weeks 3–4** | Weeks 9–10 |
| **Industry benchmarking** (every sector, add-back gap, industry trend) | **Weeks 5–6** | Weeks 9–10 |
| Stress test and plain-English questions | Weeks 3–4 (same engine) | Weeks 11–12 |
| Combined "look now" alert | Weeks 13–14 | Weeks 13–14 |

**Why they can come first:** neither needs upload screens or a review queue.
Forecasting needs only the engine and some history; industry benchmarking needs
only public filings. Both can be built, tested and shown before the app
exists.

## Why this is buildable: one engine, four modes

`[from ../research/architecture-proposals.md lines 4274–4286 (trending and
forecasting) and 4537 (the run modes)]`

Forecasting, stress testing and history are **not separate systems**. They are
the same covenant engine, the same approved definition, run in four modes:

| Mode | Runs the engine on | Gives |
|---|---|---|
| **Actual** | This quarter's certificate | Pass, watch or breach |
| **Replay** | Every past certificate | Two years of covenant history on day one |
| **Forecast** | Projected figures + the **future** limits from the step-down schedule | Days to breach, and when a limit tightens |
| **What-if** | Figures under a shock | Who breaches if profits fall 10% |

Because the same engine and definition produce all four, a forecast breach and
an actual breach are calculated identically. **Building the engine with all four
modes in weeks 3–4** is what makes the rest of this plan possible.

## The demo: five acts

The sample borrower is fictional and labelled as sample data. Industry figures
are real public data.

### Act 1: Day one. "Two years of history, from one upload."

1. Add a borrower by Companies House number. Profile and industry fill in.
2. Upload the facility agreement and the **last 8 compliance certificates**, or
   import the fund's existing covenant spreadsheet.
3. AI extracts the covenants, limits, step-down schedule and the full EBITDA
   definition with every add-back and cap. Every item cites its page.
4. The analyst reviews each item beside its highlighted page, sees the clause
   text the AI **couldn't place**, and approves.
5. **Replay rebuilds the history:**

```
Leverage   Q1 25  3.10x   Q2 25  3.25x   Q3 25  3.30x   Q4 25  3.40x
           limit 4.50x throughout
           Every quarter matches the borrower's own reported figure ✓
```

Two things on the first day: the trend that forecasting needs, without waiting a
year for new quarters, and confidence in our reading of the agreement, because
each past quarter matches the borrower's own figure.

### Act 2: Every quarter. "Checked, and you can check us."

6. The new certificate arrives. Figures extracted with pages, analyst confirms.
7. Every covenant recalculated with exact decimals. A match with the borrower's
   own figure confirms our reading (`../decisions/0005-verification-model.md`).
8. Click any number to see how it was built, down to the page.
9. Download the **Excel workbook**: live formulas, page references, the
   rounding rule printed. Change an input and the ratio moves.

### Act 3: Looking ahead. "Breach in about 75 days."

10. **Forecast panel** for each covenant:

```
Leverage   3.40x  limit 4.50x  ● Pass

⚠ Limit steps down to 4.00x at Q4 2026 (p.88, schedule 4)
   At today's figures: 0.60x headroom → 0.15x headroom

Cushion    EBITDA can fall 16% (£2.2m) before breach today
           EBITDA can fall 4% (£0.6m) after the step-down

Trend      +0.10x a quarter for 4 quarters (trailing trend)
           Projected breach: Q4 2026, about 75 days
           Range: Q4 2026 to Q2 2027. Based on 4 data points

Plan       EBITDA 11% below the borrower's own budget, 3 quarters running

Cure       If breached: about £3.1m equity needed (debt reduction route)
```

Four methods, each labelled, never blended into one magic number. The
step-down and cushion lines are plain arithmetic on the agreement's own
schedule. The trend line is a projection and says so.

### Act 4: Between quarters. "Look now."

11. **One combined alert per borrower**, every reason linked to its evidence:

```
⚠ CASTLE GROCERS - LOOK NOW
   • Winding-up petition filed by a supplier           The Gazette, 4 Dec
   • New charge registered in favour of another lender Companies House, 2 Dec
   • Leverage trending to breach in about 75 days      Forecast, Act 3
   • Grocery insolvencies up 40% on last year          Insolvency Service
```

No invented "impact score" (`phase-9-news-monitoring.md`). The reasons are the
alert, and the analyst judges severity.

### Act 5: Across the book. "If profits fall 10%, who breaches?"

12. **Industry comparison for every borrower:**

```
Real leverage    4.9x   industry 3.8x   ▲ worse than its industry
Add-backs        48%    typical ~30%    ▲ leaning harder than normal
Trend            +0.6x this year, industry +0.1x   ▲ deteriorating faster
Industry figures: FY2025, latest available · 214 companies
```

13. **Stress test:** type the question or move the slider.

```
EBITDA -10% across the book
   3 of 24 borrowers breach:  Castle Grocers · Ridgeway Freight · Holm Dental
   5 more fall below 0.25x headroom

SONIA +1.00%
   2 borrowers breach interest cover
```

Claude turns the question into a scenario; **the engine does the arithmetic.**
AI extracts and translates, it never calculates.

## The outstanding features

Every one of these exists in some form somewhere. **What we have not found is
all of them together, on each contract's exact definitions, for small UK
funds.** Not found is not proof of absence; three uniqueness claims in this
repo have already failed (`../positioning/corrections-register.md`).

⚠️ **"Not advertised" below means "not found by us".** Levercon's and Resiliq's
own sites were read on 2026-12-17: **Resiliq advertises rate-shock stress
testing and flags "covenant drift" before test dates** (no method described);
neither mentions step-downs, cure sizing, industry comparison, the add-back gap
or registry alerts. See `../positioning/competitive-landscape.md`.

| Feature | Value | Who else does something like it | Source |
|---|---|---|---|
| **Step-down forecast** | The limit tightens on a known date. Pure arithmetic, no guessing | Not advertised | architecture-proposals line 4390 |
| **Cushion** | "Profit can fall 16% before breach" is how credit committees think | Analysts do it by hand in Excel | Closed form: the EBITDA at which the ratio hits its limit |
| **Trend projection** | Days to breach, with method and range shown | Lumonic advertises breach projection | README §5, technical-research line 441 |
| **Plan vs actual** | Borrowers miss their own plans; S&P found 92% missed first-year projections | Not advertised | technical-research line 958 |
| **Equity cure calculator** | The question asked at every breach | Allvue publishes nothing on it | technical-research line 957; closed-form `minimum_required`, architecture-proposals lines 4417 and 4790 |
| **Industry comparison, all sectors** | One company or the whole industry? | Allvue (pooled private data, big funds); FAME and Company Watch (no covenants) | `phase-8-industry-benchmarking.md` |
| **Add-back gap** | Passes its covenant but is worse than its industry | Not found | `phase-8-industry-benchmarking.md` |
| **Stress test + plain-English questions** | "Who breaches if profits fall 10%" in seconds | 73 Strings advertises scenario analysis; Resiliq advertises rate shocks | README, "Very hard" tier |
| **Day-one history** | The trend and forecast work from the first upload | Not advertised by the tools we checked | architecture-proposals line 3371 |
| **Combined "look now" alert** | Every signal in one place, next to the covenants | Red Flag Alert and Creditsafe alert separately, without covenants | README "Agentic monitoring" |
| **Gazette winding-up petitions** | The most severe public distress signal, free | Red Flag Alert | technical-research line 1536 |
| **Excel tracker import** | Nothing re-typed; the fund's spreadsheet becomes the starting point | Not advertised | README "Sits alongside Excel" |
| **Excel backtest workbook** | Every number checkable offline | Lumonic advertises source traceability | ADR 0005 |

## Added from the competitor review (confirmed by Jai, 2026-12-17)

Reading Levercon, Resiliq, Capsa AI and ArcaLabs on 2026-12-17 showed five
things worth adding. **Jai confirmed the first four for the MVP** (`../positioning/competitive-landscape.md`).

| Feature | What we would build | Where | Extra time `[ESTIMATE]` |
|---|---|---|---|
| **Amendments and waivers** | Upload an amendment; AI shows what changed in the covenants; analyst approves; a new locked version takes effect from its date. Waivers recorded against the test they cover | M3, M4 | Small: versioned definitions are already in the schema |
| **Quarterly monitoring note** | One page per borrower: results, headroom, forecast, industry position, events. The engine supplies every number; Claude drafts the wording; the analyst edits and signs off. Word and PDF | M4 | About 3 days |
| **Borrower chasing** | A calendar of what each borrower owes and when; reminder emails before and after the due date; overdue list on the dashboard | M5 | About 1 week |
| **Investor evidence pack** | One click: every covenant tested this period, who approved it, when, against which version. Built from the audit trail | M7 | About 3 days |
| **Email in** | A private address per borrower; attachments file themselves against the facility and queue for review | After MVP | About 1 week, plus attachment scanning |

These four move the estimate from about 16 weeks to **about 18**.

**Left for later:** comparing terms with the fund's past deals (needs several
agreements loaded), underwriting memos, and an MCP connection for AI
assistants.

## Honesty rules for forecasting

Forecasting is where a product like this most easily overclaims. These rules
are part of the feature:

1. **Four methods, shown separately.** Step-down and cushion are arithmetic;
   trend and plan-vs-actual are projections. Never blend them into one score.
2. **Every projection shows its method, its data points and a range.** "About
   75 days, based on 4 quarters", not "breach on 14 March".
3. **Too little history means no projection.** Below a minimum number of
   quarters, the trend line says so instead of guessing.
4. **Test the forecaster before claiming anything.** Milestone 0 picks
   agreements whose borrowers publish quarterly figures, so in weeks 3–4 the
   projections can be replayed against what actually happened. `[ASSERTED]`
   many US-listed borrowers disclose their covenant ratios in quarterly
   filings, which would give ground truth for the engine too. **Check in
   Milestone 0.**
5. **Earn a statistic before quoting one.** Allvue publishes "a 25-point
   percentile jump means a 67% breach chance". We quote nothing like that until
   our own data supports it (technical-research line 959).

## Cross-fund benchmarking

**It cannot be in an MVP, and difficulty is not the reason.** With no clients,
there is no other fund's data to pool, at any level of effort. It also needs
written permission from each fund on each loan (`phase-8-benchmarking.md`).

**What the MVP does instead:** the schema carries a per-loan consent flag and
anonymised sector and size tags from Milestone 3, so cross-fund comparison
switches on as funds join and agree, with no rebuild. Until then, industry
comparison from public data answers the same question.

## Simplifications that cut work, not value

1. **No paid layout parser.** Claude's citations give the page; the PDF viewer
   highlights the cited text. Text-based PDFs only for now.
2. **Companies House by daily polling,** not the streaming API.
3. **Three covenant types:** leverage, interest cover, cashflow cover.
   `[ASSERTED]` the most common in UK lower mid-market lending; confirm in the
   corpus. Anything else goes to the "couldn't place" list.
4. **PDF certificates only,** until open question Q3 is answered.

Industry comparison covers **every sector**. The monthly files hold every
company anyway, so parsing all of them costs no more than parsing five; thin
sectors hide themselves behind the minimum company count.

## Milestones

The differentiators first, then the app around them. Each milestone ends in
something you can show.

| # | Weeks | Build | Show |
|---|---|---|---|
| **0** | 1–2 | Test setup and CI. **Corpus:** 10 agreements with maintenance covenants, chosen where the borrower publishes quarterly figures. **Extraction spike** (accuracy, cost, citations with structured output). **iXBRL spike** (usable EBITDA share) | The accuracy number and cost per agreement |
| **1** | 3–4 | **Engine and forecasting.** Eight-node AST, exact decimals, rounding policy, all four modes. Step-down schedules resolved by test date, cushion and equity cure in closed form, trend projection with range, plan vs actual, what-if shocks. Excel workbook from the same AST, round-trip tested. **Forecaster back-tested on the corpus history** | "Breach in about 75 days" on a real company's history, and how close that projection would have been |
| **2** | 5–6 | **Industry benchmarking.** Harvest the last 12 months of filings, read the numbers, medians by industry and size for **every** sector, borrower vs industry, add-back gap, industry trend, sector insolvencies. Shared reference tables | Any UK company number in, its industry comparison out |
| **3** | 7–8 | Database with the tenant boundary and consent flag, secure upload, extraction, review, approve. Security agent attacks 1–7 | Upload, review, approve |
| **4** | 9–11 | **Acts 1, 2 and 3 in the app:** certificate extraction, quarterly test, day-one history, trace, Excel download, **forecast panel, industry panel**, portfolio overview. **Amendments and waivers** (upload, see what changed, approve, new locked version). **Quarterly monitoring note** drafted for sign-off | The core demo on a real agreement, an amendment applied, and a signed-off note |
| **5** | 12–14 | **Act 5 in the app:** stress test, plain-English questions, Excel tracker import. **Borrower chasing:** reporting calendar, reminder emails, overdue list | "Who breaches at -10%", and a reminder sent for a late certificate |
| **6** | 15–16 | **Act 4:** Companies House polling, Gazette petitions (with dismissals paired, solvent liquidations excluded), the combined "look now" alert | The alert, every reason linked |
| **7** | 17–18 | Open the AWS account and deploy. **Investor evidence pack** from the audit trail. Demo tenant, security pass, greyscale and reduced-motion checks, demo script | A URL with all five acts |

`[ESTIMATE]` **About 18 weeks for one full-time developer with Claude Code.**
Forecasting and industry benchmarking can be shown at **week 6**, before the
app exists. The core demo is in the app at week 11 and the full demo at week
18. Milestone 0 is the biggest swing factor.

If time runs short, cut from the end of a milestone, never the honesty rules or
the security attacks.

## Parallel track: the 10 conversations

Building starts now; the answers sharpen the later milestones:

| Question | Changes |
|---|---|
| Certificates as PDF or Excel? (Q3) | A second ingestion path |
| Monthly management accounts? (Q4) | Monthly forecasts instead of quarterly |
| **Do borrowers send budgets, or is there a banking case?** | Whether plan-vs-actual is possible |
| Already use FAME, Red Flag Alert or Creditsafe? | What to lead the demo with |
| **Design partner?** | Real agreements, real history, the best possible demo |

## Rules for every milestone

- Test first; unit and integration tests; CI green before merging
- The security agent attacks every feature and reports whether it broke it
- A proven library over hand-rolled code, unless the library is the risk
- Read the Next.js docs in `node_modules` before writing Next.js code
- AI extracts and translates; **the engine calculates**
- No `Co-Authored-By` trailers; no em dashes in the README

## Traps already found

Each fails silently and passes a happy-path test.

| Trap | Handled in |
|---|---|
| Citations and structured output can't share one request | M0 |
| Excel's floating point disagrees with our decimals | M1 |
| A frequency-changing amendment silently re-points every step-down | M1 |
| Equity cures double-counted, or applied for the wrong number of quarters | M1 |
| Covenant EBITDA and filed-accounts EBITDA are different numbers | M2 |
| The industry figure moves after a report is shown, so freeze it at the test date | M2, M4 |
| Next.js proxy truncates large uploads without an error | M3 |
| A presigned PUT can't enforce size or type | M3 |
| A browser-chosen file key can overwrite another fund's file | M3 |
| Table owners bypass row security; `search_path` is not a boundary | M3 |
| Unique and foreign keys reveal another tenant's data exists | M3 |
| Covenants test the borrower **group**; Companies House files per **company**. `[ASSERTED]` Record every obligor's and the parent's company number, compare industry figures on the group's consolidated accounts, and watch all of them for events | M2, M3, M6 |
| A replay that matches the borrower may share a misreading of the agreement, so a match is evidence, not certification | M4 |
| Solvent liquidations scored as distress | M6 |
| Colour-only status vanishes in greyscale | Every screen |

## Cost to run

`[ESTIMATE]` until Milestone 0 measures it: about £1 of Claude per agreement,
pennies per certificate and per plain-English question. Companies House, the
Gazette and the Insolvency Service are free. Storage is pennies a month.
Hosting is a small database and app server, priced at Milestone 7.

## Decisions for Jai

| # | Decision | Recommendation |
|---|---|---|
| 1 | Host | AWS London: its upload constraints and malware scanning are verified, Azure's are not. Open the account at Milestone 7 |
| 2 | Login system | Decide in Milestone 3 after checking options against Next.js 16.3 |
| 3 | AI model | Claude Opus 5.5 by default; the spike measures Sonnet 5.5. Your call once the numbers exist |
| 4 | Who builds what | Does Dev write code, or own the fund conversations? |

## What success looks like

- A measured accuracy number, cost per agreement, and forecast back-test
- Forecasting and industry benchmarking working on real data by week 6
- All five acts running on a real agreement, at a URL
- An analyst at a target fund watching it on **their own redacted agreement**
  and seeing two years of their covenant history and a forecast built from it

## Related

`README.md` (phase index) · `how-it-all-fits-together.md` ·
`../decisions/0005-verification-model.md` ·
`../research/architecture-proposals.md` lines 4274–4436 (forecasting,
step-downs, cures) · `../open-questions.md`
