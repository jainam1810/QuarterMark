# QuarterMark MVP plan

Written 2026-12-17, **rewritten the same day.** For Jai and Dev, the people
building it.

> **Why it was rewritten.** The first version was a covenant parser with a
> dashboard. Jainam's objection was right: anyone can build an AI parser. It
> also dropped forecasting, which the README promises, and cut industry
> benchmarking to a corner. This version is built around the features that
> create value, and the research shows they are cheaper than they look.

## The idea in one line

**Anyone can build the AI parser. QuarterMark is what happens after it:** it
finds the quarters a borrower mis-reported, forecasts the breach before it
happens, stress-tests the whole book, compares each borrower with its industry,
and combines every warning into one alert. Every number is checkable to the page.

## Why this is buildable: one engine, four modes

`[from ../research/architecture-proposals.md lines 4274–4286 (trending and
forecasting) and 4537 (the run modes)]`

Forecasting, stress testing and back-testing are **not separate systems**. They
are the same covenant engine, the same approved definition, run in four modes:

| Mode | Runs the engine on | Gives |
|---|---|---|
| **Actual** | This quarter's certificate | Pass, watch or breach |
| **Replay** | Every past certificate | The quarters the borrower mis-reported |
| **Forecast** | Projected figures + the **future** limits from the step-down schedule | Days to breach, and when a limit tightens |
| **What-if** | Figures under a shock | Who breaches if profits fall 10% |

Because the same engine and definition produce all four, a forecast breach and
an actual breach are calculated identically. There is never a "the model said
one thing, the system said another" moment. **Build the engine with all four
modes from Milestone 1** and the outstanding features become additions, not
rewrites.

## The demo: five acts

The sample borrower is fictional and labelled as sample data. Industry figures
are real public data.

### Act 1: Day one. "Your borrower has been mis-reporting."

1. Add a borrower by Companies House number. Profile and industry fill in.
2. Upload the facility agreement and the **last 8 compliance certificates**, or
   import the fund's existing covenant spreadsheet.
3. AI extracts the covenants, limits, step-down schedule and the full EBITDA
   definition with every add-back and cap. Every item cites its page.
4. The analyst reviews each item beside its highlighted page, sees the clause
   text the AI **couldn't place**, and approves.
5. **Replay runs on every past quarter:**

```
Q1 25 ✓   Q2 25 ✓   Q3 25 ✗   Q4 25 ✓

Q3 2025   Borrower reported 3.90x   Recalculated 4.62x   Limit 4.50x
          £1.35m exceptional items above the £500k cap        → p.31 cl.1.1(d)(iii)
          £1.09m run-rate synergies, no Permitted Acquisition → p.31 cl.1.1(d)(vii)
```

Value on the first day, before a single new quarter arrives. This is the
README's worked example, made real.

### Act 2: Every quarter. "Checked, and you can check us."

6. The new certificate arrives. Figures extracted with pages, analyst confirms.
7. Every covenant recalculated with exact decimals and checked against the
   borrower's own reported figure.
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

Trend      +0.20x a quarter for 4 quarters (trailing trend)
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
   • Winding-up petition filed by a supplier          The Gazette, 4 Dec
   • New charge registered in favour of another lender Companies House, 2 Dec
   • Leverage trending to breach in about 75 days      Forecast, Act 3
   • Grocery insolvencies up 40% on last year          Insolvency Service
```

No invented "impact score" (`phase-9-news-monitoring.md`). The reasons are the
alert, and the analyst judges severity.

### Act 5: Across the book. "If profits fall 10%, who breaches?"

12. **Stress test:** type the question or move the slider.

```
EBITDA -10% across the book
   3 of 24 borrowers breach:  Castle Grocers · Ridgeway Freight · Holm Dental
   5 more fall below 0.25x headroom

SONIA +1.00%
   2 borrowers breach interest cover
```

Claude turns the question into a scenario; **the engine does the arithmetic.**
AI extracts and translates, it never calculates.

13. **Industry comparison for every borrower:**

```
Real leverage    4.9x   industry 3.8x   ▲ worse than its industry
Add-backs        48%    typical ~30%    ▲ leaning harder than normal
Trend            +0.6x this year, industry +0.1x   ▲ deteriorating faster
Industry figures: FY2025, latest available · 214 companies
```

## The outstanding features

Every one of these exists in some form somewhere. **What we have not found is
all of them together, on each contract's exact definitions, for small UK
funds.** Not found is not proof of absence; three uniqueness claims in this
repo have already failed (`../positioning/corrections-register.md`).

| Feature | Value | Who else does something like it | Source |
|---|---|---|---|
| **Day-one replay** | Finds past mis-reporting before a new quarter arrives | Not advertised by the tools we checked | architecture-proposals line 3371 |
| **Step-down forecast** | The limit tightens on a known date. Pure arithmetic, no guessing | Not advertised | architecture-proposals line 4390 |
| **Cushion** | "Profit can fall 16% before breach" is how credit committees think | Analysts do it by hand in Excel | Closed form: the EBITDA at which the ratio hits its limit |
| **Trend projection** | Days to breach, with method and range shown | Lumonic advertises breach projection | README §5, technical-research line 441 |
| **Plan vs actual** | Borrowers miss their own plans; S&P found 92% missed first-year projections | Not advertised | technical-research line 958 |
| **Equity cure calculator** | The question asked at every breach | Allvue publishes nothing on it | technical-research line 957; closed-form `minimum_required`, architecture-proposals lines 4417 and 4790 |
| **Stress test + plain-English questions** | "Who breaches if profits fall 10%" in seconds | 73 Strings advertises scenario analysis | README, "Very hard" tier |
| **Industry comparison, all sectors** | One company or the whole industry? | Allvue (pooled private data, big funds); FAME and Company Watch (no covenants) | `phase-8-industry-benchmarking.md` |
| **Add-back gap** | Passes its covenant but is worse than its industry | Not found | `phase-8-industry-benchmarking.md` |
| **Combined "look now" alert** | Every signal in one place, next to the covenants | Red Flag Alert and Creditsafe alert separately, without covenants | README "Agentic monitoring" |
| **Gazette winding-up petitions** | The most severe public distress signal, free | Red Flag Alert | technical-research line 1536 |
| **Excel tracker import + cross-check** | No re-typing; finds errors in the fund's own spreadsheet | Not advertised | README "Sits alongside Excel" |
| **Excel backtest workbook** | Every number checkable offline | Lumonic advertises source traceability | ADR 0005 |

## Honesty rules for forecasting

Forecasting is where a product like this most easily lies. These rules are part
of the feature, not decoration:

1. **Four methods, shown separately.** Step-down and cushion are arithmetic;
   trend and plan-vs-actual are projections. Never blend them into one score.
2. **Every projection shows its method, its data points and a range.** "About
   75 days, based on 4 quarters" not "breach on 14 March".
3. **Too little history means no projection.** Below a minimum number of
   quarters, the trend line says so instead of guessing.
4. **Test the forecaster before claiming anything.** Milestone 0 picks
   agreements whose borrowers publish quarterly figures, so the projections can
   be replayed against what actually happened. `[ASSERTED]` many US-listed
   borrowers disclose their covenant ratios in quarterly filings, which would
   also give ground truth for the replay. **Check in Milestone 0.**
5. **Earn a statistic before quoting one.** Allvue publishes "a 25-point
   percentile jump means a 67% breach chance". We quote nothing like that until
   our own data supports it (technical-research line 959).

## Cross-fund benchmarking

**It cannot be in an MVP, and difficulty is not the reason.** With no clients,
there is no other fund's data to pool, at any level of effort. It also needs
written permission from each fund on each loan (`phase-8-benchmarking.md`).

**What the MVP does instead:** the schema carries a per-loan consent flag and
anonymised sector and size tags from Milestone 2, so cross-fund comparison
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

**Changed from the first version:** industry comparison now covers **every
sector**. The monthly files hold every company anyway, so parsing all of them
costs no more than parsing five; thin sectors hide themselves behind the
minimum company count.

## Milestones

Riskiest unknown first. Each ends in something you can show.

| # | Weeks | Build | Show |
|---|---|---|---|
| **0** | 1–2 | Test setup and CI. **Corpus:** 10 agreements with maintenance covenants, chosen where the borrower publishes quarterly figures. **Extraction spike** (accuracy, cost, citations with structured output). **iXBRL spike** (usable EBITDA share) | The accuracy number, cost per agreement, and whether forecasts can be back-tested |
| **1** | 3–4 | **The engine, all four modes.** Eight-node AST, exact decimals, rounding policy, step-down schedules resolved by test date, cushion and equity cure in closed form (no iterative solver), trace. Excel workbook from the same AST, round-trip tested in CI | Definition in; actual, replay, forecast and what-if out, plus a workbook |
| **2** | 5–6 | Database with the tenant boundary and consent flag, secure upload, extraction, review, approve. Security agent attacks 1–7 | Upload, review, approve |
| **3** | 7–8 | **Act 1 and Act 2:** certificate extraction, quarterly test, **day-one replay**, trace, Excel download, portfolio overview, **spreadsheet import with cross-check** | A real agreement, its history replayed, a hidden breach found |
| **4** | 9–10 | **Act 3 and Act 5 (stress):** forecast panel with all four methods, equity cure screen, stress test, plain-English questions | "Breach in about 75 days" and "who breaches at -10%" |
| **5** | 11–12 | **Industry, all sectors:** harvest pipeline, medians by industry and size, add-back gap, borrower-vs-industry trend, sector insolvencies | Act 5's industry panel |
| **6** | 13–14 | **Act 4:** Companies House polling, Gazette petitions (with dismissals paired, solvent liquidations excluded), the combined "look now" alert | The alert, every reason linked |
| **7** | 15–16 | Open the AWS account and deploy. Demo tenant, security pass, greyscale and reduced-motion checks, demo script | A URL with all five acts |

`[ESTIMATE]` **About 16 weeks for one full-time developer with Claude Code.**
The core loop is showable at week 8 and the full demo at week 16. Milestone 0
is the biggest swing factor.

If time runs short, cut from the end of a milestone, never the honesty rules or
the security attacks.

## Parallel track: the 10 conversations

Building starts now; the answers sharpen Milestones 3 to 6:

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
| Next.js proxy truncates large uploads without an error | M2 |
| A presigned PUT can't enforce size or type | M2 |
| A browser-chosen file key can overwrite another fund's file | M2 |
| Table owners bypass row security; `search_path` is not a boundary | M2 |
| Unique and foreign keys reveal another tenant's data exists | M2 |
| Citations and structured output can't share one request | M0 |
| Excel's floating point disagrees with our decimals | M1 |
| A frequency-changing amendment silently re-points every step-down | M1 |
| Equity cures double-counted, or applied for the wrong number of quarters | M1 |
| A replay that matches the borrower may confirm a shared misreading, so it is evidence, not certification | M3 |
| Covenant EBITDA and filed-accounts EBITDA are different numbers | M5 |
| The industry figure moves after a report is shown, so freeze it | M5 |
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
| 2 | Login system | Decide in Milestone 2 after checking options against Next.js 16.3 |
| 3 | AI model | Claude Opus 5.5 by default; the spike measures Sonnet 5.5. Your call once the numbers exist |
| 4 | Who builds what | Does Dev write code, or own the fund conversations? |

## What success looks like

- A measured accuracy number, cost per agreement, and forecast back-test
- All five acts running on a real agreement, at a URL
- An analyst at a target fund watching Act 1 on **their own redacted agreement
  and history**, and seeing a quarter they didn't know was wrong

## Related

`README.md` (phase index) · `how-it-all-fits-together.md` ·
`../decisions/0005-verification-model.md` ·
`../research/architecture-proposals.md` lines 4274–4436 (forecasting,
step-downs, cures) · `../open-questions.md`
