# Phase 8 — Industry benchmarking (replaces cross-fund benchmarking)

**Verdict: 🟢 Buildable today from free public data. No deadline, no
permission needed, no critical mass required.**
Checked 2026-10-25. **Corrected 2026-10-25** — see the box below.

> ⚠️ **CORRECTION, same day.** Earlier versions of this document said the
> archive is only 12 months deep and that delay destroys history permanently,
> and moved the harvester into Phase 0 on that basis. **That was wrong.**
> Companies House publishes a **historic monthly archive going back to 2008**
> at `historicmonthlyaccountsdata.html`, freely downloadable at any time.
>
> I asserted the urgency from a third-party guide which described only the
> 12-month page, without checking the same site for an archive. The archive is
> one link away on that site.
>
> **What changes:** the harvester has no deadline and leaves Phase 0. It can be
> built when the feature is built.
> **What does not change:** everything else — licensing, borrower size,
> parsing, the two-EBITDA-bases finding.

## What this is, and what it replaced

**Jainam's framing, which is the correct one:**

> "If I gave a loan to grocery retail, then how is the grocery retail industry
> across the UK performing, and how is that particular company performing —
> compare them, that's it."

**One borrower vs its UK sector, using public data.** This is *industry*
benchmarking.

It replaces **cross-fund benchmarking** — pooling borrower data across rival
lenders — which is dead. See `phase-8-benchmarking.md` for why (legal
permission, then critical mass; it failed on both). Jainam's objection was the
decisive one:

> "Why the hell would some other funds share their data with any other funds —
> no one wants to."

Correct. Funds would share with an anonymising vendor, not each other, and that
model requires Allvue's 500 clients and 20 years of trust. Not available to us.

**Industry benchmarking needs no permission from anyone.** That is the whole
point.

## It also answers the documented customer need

`../positioning/customer-discovery.md:40`:

> "A single fund holds only a few borrowers per sector, so it cannot tell
> whether *one borrower* is struggling or *the whole sector* is."

Public sector data answers this. You do not need rival loan books to know UK
grocery retail had a bad year.

## The finding that makes it work: borrower size

This was nearly a blocker and turns out to be the opposite.

`[VERIFIED 2026-10-25]` UK company size thresholds, for financial years
beginning on or after **6 April 2025** (uprated by SI 2024/1303 — figures rose
~50%, employee counts unchanged):

| Size | Turnover | Balance sheet | Employees | Files a P&L? |
|---|---|---|---|---|
| Micro | ≤ £1m | ≤ £500k | ≤ 10 | ❌ |
| Small | ≤ £15m | ≤ £7.5m | ≤ 50 | ❌ **not until 2028** |
| Medium | ≤ £54m | ≤ £27m | ≤ 250 | ✅ **yes, today** |
| Large | above | above | above | ✅ **yes, today** |

A company qualifies by meeting **two of three**.

**Why this rescues the feature.** A £50m–£500m fund writing £3m–£30m loans lends
to borrowers with roughly £2m–£15m EBITDA — which implies turnover well above
the £15m small-company ceiling. **Most of our borrowers, and most of their
sector peers, are medium or large companies that file a full profit and loss
account today.**

⚠️ The genuine gap: borrowers under ~£15m turnover. Those have **no public P&L
until 1 April 2028**, and even then there is an **opt-out keeping it off the
public register**. So the smallest borrowers may never be comparable from free
data. Be honest about this in the product — show coverage, never a silent gap.

## Data sources, verified

### 1. Filed accounts — free, machine-readable `[VERIFIED]`

Companies House publishes **electronically filed accounts as iXBRL** in free
bulk files:

- **Daily files** — last 60 days
- **Monthly files** — last 12 months
- ZIP archives of iXBRL (`.html`) plus a few plain XBRL (`.xml`)
- Open Government Licence v3.0 — commercial use permitted, attribution required

### 2. Insolvency rates by sector — free, monthly `[VERIFIED]`

The Insolvency Service publishes company insolvencies **split by SIC 2007**,
monthly, roughly 2–3 weeks after month end, **back to 2015**:

- **Table 1C** — England & Wales
- **Table 4b** — Scotland

⚠️ Where a company has multiple SIC codes, **only the first is counted**.

This is a sector *distress* benchmark rather than a financial one, and it pairs
directly with Phase 6 early warning.

### 3. SIC 2007 granularity — sufficient `[VERIFIED]`

Five-digit codes. "Grocery retail" is a real bucket (e.g. `47110`, retail sale
in non-specialised stores with food predominating). Granular enough for a
meaningful peer set.

### 4. Stock market / live market data APIs — ❌ rejected, three reasons

`[Jainam's suggestion 2026-10-25: "any active API which provides live market
data... maybe stock market data?"]` Good instinct, and it fails on three
independent grounds — any one of which is enough.

**Reason 1 — the licensing cost is prohibitive, and it is an ongoing liability.**
`[VERIFIED 2026-10-25]`

| Provider | Finding |
|---|---|
| Financial Modeling Prep | Displaying or redistributing data requires a separate **Data Display and Licensing Agreement**; self-serve plans sit under a **personal-use** tab |
| Alpha Vantage | Standard terms grant a **personal, non-commercial licence** unless agreed otherwise in writing |
| FTSE Russell | **Redistribution is its own licence tier.** One wealth manager was quoted **~£40,000** merely to quote FTSE index values in client material; fees scale with AUM and user count |

⚠️ These are third-party summaries, not the primary terms — but they agree, and
they all point the same way: **no standard plan permits showing this data inside
a product we sell.** Contrast Companies House: Open Government Licence v3.0,
free, commercial use explicitly permitted, no negotiation.

For a bootstrapped product, a per-seat market-data licence is not a cost line —
it is a structural dependency on a counterparty who can reprice us at renewal.

**Reason 2 — listed companies are not comparable to our borrowers.**
UK listed grocery retail is Tesco and Sainsbury's: £20bn+ turnover. Our
borrower is a £30m regional chain. Different margins, different cost of capital,
different capital structure. Comparing their *levels* is misleading, and a
misleading benchmark is the Phase 2 failure mode — confidently wrong.

**Reason 3 — and this is the decisive one: share prices are the wrong metric.**

A covenant measures **leverage, interest cover and cash flow**. None of those is
market data. They come from **accounting** data.

Share prices measure equity sentiment, which no covenant tests. So the live feed
would buy us a number we do not compare against anything.

**And listed companies file at Companies House too.** We already get their full
accounts free under OGL. We get the data that matters without paying for the
data that does not.

### 5. Where market data *would* be legitimate

Not for levels — for **trend direction**. "UK listed food retail revenue is down
8% year on year" is a real sector signal even though Tesco is not our borrower's
peer. If that is ever wanted, the licensed-free route is UK government data
(ONS, Bank of England statistical database), not a commercial equity feed.

`[DEFERRED]` Not needed for v1. Accounts give us the trend too, just later.

### 6. ONS profitability — ❌ rejected `[VERIFIED]`

ONS *Profitability of UK companies* splits private non-financial corporations
into only four groups: UK continental shelf, manufacturing, non-financial
services, and other. **Far too coarse** — there is no "grocery retail". Latest
release found was April–June 2025, published 28 Nov 2025, and the quarterly
figures are published only once a year. Not usable for this.

## How often does the comparison run?

`[Jainam's question 2026-10-25: "daily basis, weekly basis, monthly, quarterly?"]`

**The governing rule: you cannot compare more often than your borrower reports.**

A borrower's EBITDA arrives in a quarterly compliance certificate, for a quarter
that ended maybe 45 days ago. Running that against today's sector figure every
morning produces a number that *looks* live and is not. That is false precision,
and it is the same failure mode Phase 2 identified as fatal to trust.

So the answer is not one frequency — it is **four layers moving at different
speeds**, and only one of them is the benchmark itself.

| Layer | Frequency | Needs new borrower data? | Source |
|---|---|---|---|
| **Company events** — new charges, director exits, overdue accounts | **Daily** | No | Companies House stream (Phase 6) |
| **Sector distress rate** — insolvencies in the borrower's SIC code | **Monthly** | No | Insolvency Service |
| **The benchmark comparison** — borrower vs sector | **Quarterly** | **Yes** | Harvested accounts |
| **Sector medians refresh** — as peers file | Rolling / annual | No | Harvested accounts |

**The two middle layers are the commercially interesting ones**, because they
move *without waiting for the borrower*. An alert reading *"insolvencies in your
borrower's sector are up 40% this quarter"* is actionable on a Tuesday in month
two, with no new borrower numbers at all. That is the "save analyst time"
promise working between reporting dates.

### 🔴 The design constraint this creates: snapshot the sector, do not recompute it

The sector median **drifts continuously** as peer companies file their accounts.
So if Q1's comparison is recomputed from today's sector data, **the same
historical comparison changes every time anyone opens it.** An analyst who
showed the Q1 chart to an investment committee could not reproduce it a month
later.

**Therefore: the sector benchmark must be stored as at the borrower's test
date**, not recalculated live. The comparison is a recorded fact, not a query.

This is the **same bitemporal requirement already committed to for covenant
definitions** in Phase 1 — "what did we believe, and as at when". The sector
benchmark is a second consumer of that machinery, which is an argument for
getting it right in Phase 3 rather than bolting it on.

⚠️ It also means a re-stated or late-filed peer account must not silently
rewrite history. Corrections create a **new** version; the old one stays
readable.

## When the comparison switches on, and how often each number updates

`[Jainam 2026-12-17]` Proposed: when a new borrower joins, set the system up,
enable industry benchmarking only after 3 months, calculate on those 3 months,
then recalculate every month.

**The instinct is right: never show a comparison before it is reliable.** Two
parts of the mechanism change.

### 1. Switch on when the data is ready, not after a timer

Waiting 3 months creates no industry data. The industry figures come from
accounts companies have **already filed**, so they exist on day one. And 3
months of filings would be a **biased slice**, covering only the companies that
happened to file in those months, so it is worse than the full 12 months we
can download immediately.

**The comparison switches on when both are true:**

| Condition | Why |
|---|---|
| The borrower's **first compliance certificate** is in | The borrower side needs real numbers |
| The industry group has **enough companies** | Too few means show nothing (minimum to be set in the spike) |

**In practice this lands close to Jainam's 3 months.** A new loan's first
certificate usually arrives within a quarter. And for an **existing loan**, the
fund can upload its latest certificate at onboarding, so the comparison works
**on day one**. That upload doubles as a correctness check on the covenant
definition (`../research/architecture-proposals.md:3371`).

### 2. Only one row can change monthly

| Row | Updates | Because its numbers come from |
|---|---|---|
| Covenant leverage | **Quarterly** | The borrower's compliance certificate |
| Real (statutory) leverage | **Quarterly** | The same certificate |
| Add-backs % | **Quarterly** | The same certificate |
| Industry insolvencies | **Monthly** ✅ | Insolvency Service, published monthly |

Recalculating the first three monthly would show the same numbers in two months
out of three. Worse, recalculating against an industry figure that has moved
**breaks the freeze rule above**, so the Q1 report would change after it was
shown to an investment committee.

The industry figure itself **refreshes monthly in the background** as new
accounts arrive. Each quarter's comparison uses the figure **as at that
quarter's test date**, frozen.

⚠️ **One exception, unverified:** if borrowers also send **monthly management
accounts** (some facility agreements require them), real leverage and the
add-back trend could update monthly too. **Ask funds.** Recorded as
`../open-questions.md` Q4.

## What the comparison actually is

`[Jainam 2026-10-25: "once arrived, our platform will show... how this company
performed in this quarter compared to that industry quarter average"]`

Right feature. Two things in that sentence do not exist, and both have clean
answers.

### Problem 1 — there is no "industry quarterly average"

**UK private companies file accounts annually, not quarterly.** There is no
public Q1-2026 figure for UK grocery retail and there never will be. So a
quarter-to-quarter comparison cannot be built from this data at any price.

**What works instead: LTM against annual.** And this falls out for free, because
**the covenant is already a twelve-month measure** — leverage is Net Debt /
*LTM* EBITDA. The borrower's quarterly submission therefore already contains a
12-month figure, and a sector annual figure is also a 12-month figure.

| | Window | Comparable? |
|---|---|---|
| Borrower Q1-2026 submission | LTM to 31 Mar 2026 | ✅ 12 months |
| Sector peer accounts | FY to 31 Dec 2024 | ✅ 12 months |

Both are twelve-month windows, so **seasonality cancels** — any LTM period
contains exactly one Christmas, which matters enormously in retail. This is why
LTM-vs-annual is sound and quarter-vs-quarter would not have been even if the
data existed.

⚠️ **But label the vintage.** Those two windows end 15 months apart. The screen
must say *"sector: FY2024, latest available"* — never imply the sector figure is
current. Per Phase 2, a confidently-wrong comparison is worse than none.

### Problem 2 — 🔴 the borrower's EBITDA and the sector's EBITDA are different metrics

**This is the one that would have broken the feature silently.**

The borrower's covenant EBITDA is a **negotiated, contract-specific** number
with add-backs. The sector figure derived from filed accounts is **statutory**
EBITDA with no add-backs. Comparing them makes every borrower look better than
its sector, because add-backs inflate EBITDA and therefore deflate leverage.

**The magnitude is not a rounding error.** `[VERIFIED 2026-10-25, S&P Global
Ratings add-back study]`

| Finding | Figure |
|---|---|
| Add-backs as share of management-projected EBITDA (2022 deals) | **over 29%** |
| Add-backs as share of LTM reported EBITDA (2022 deals) | **almost 55%** |
| Add-backs, median over the study's life | **~30%** |
| Leverage understatement vs outcome, median (~700 M&A/LBO deals) | **2.3 turns at 1 year, 2.7 at 2 years** |
| Companies missing their own first-year projections | **92%** |

S&P's own characterisation: expanding adjusted-EBITDA definitions produce *"an
inflation of profitability and an artificial deflation of leverage"*.

The regulators agree. `[VERIFIED]` The **FSB** *Report on Vulnerabilities in
Private Credit* (6 May 2026) states headline leverage **may be understated
because of EBITDA adjustments**, and cites S&P's 2.2x year-one / 2.9x year-two
under-projection for 2015–2019 deals. **IOSCO** FR03/2024 says add-backs *"may
overstate EBITDA and thus understate debt-to-EBITDA leverage multiples"*.

⚠️ Several of these figures reached us via secondary coverage (PitchBook, FSB
citation). **Verify against the original S&P publications before putting any
number in front of a customer.**

### Therefore: compute two leverage figures, not one

| Basis | EBITDA used | Compared against |
|---|---|---|
| **Covenant** | Agreement's definition, with add-backs | The covenant threshold |
| **Statutory** | Accounts basis, no add-backs | The sector median |

Never cross the columns. Covenant leverage belongs next to the covenant limit;
statutory leverage belongs next to the sector. Mixing them understates the
borrower by roughly 2+ turns, which is the difference between comfortable and
in breach.

### 🟢 And the gap between the two columns is the best signal in the product

If the borrower's covenant EBITDA is 30% above its statutory EBITDA, that is
**normal**. If it is 60% above, that is **add-back inflation** — and S&P found
larger add-back levels *"create higher event risk and potential credit
degradation"*.

**So the comparison has a third axis nobody asked for and everybody wants:**

> *"Your borrower's add-backs account for 48% of adjusted EBITDA. The S&P study
> median is ~30%. Their reported leverage of 3.4x is 4.9x on a statutory basis,
> against a sector median of 3.8x."*

That is a finding an analyst cannot get from any spreadsheet, it works at
**n=1**, it needs no peer pooling, and it is exactly the *"add-back inflation"*
signal our own `../research/technical-research.md:958` flagged in August.

⚠️ It also depends entirely on Phase 2 extracting the add-back list correctly —
which is the hardest extraction target (`phase-2-extraction-spike.md` rates
EBITDA definitions at 0.65–0.85). **This feature inherits Phase 2's accuracy
ceiling, so the add-back list stays human-verified.**

## Harvest everything, keep almost nothing

`[Jainam 2026-10-25]` Proposed a targeted harvest: download only the sectors we
have borrowers in, triggered when a fund onboards a loan, because *"there will
be hundreds of sectors and downloading all of them blindly is a waste of
storage."*

**Right instinct, wrong mechanism.** Three facts decide it.

### Fact 1 — the download cannot be filtered by sector `[VERIFIED]`

The bulk file is **one ZIP containing every filing**. Companies House offers no
"grocery retail only" option. Selecting by sector would mean identifying the
companies first and then pulling each one through the **Document API, which is
rate-limited and documented as not scaling** for bulk work.

So the targeted plan downloads the same bytes and then discards most of them.
The saving does not exist.

### Fact 2 — the storage is trivially cheap `[VERIFIED 2026-10-25]`

Actual daily file sizes from `download.companieshouse.gov.uk`:

| Day type | Size |
|---|---|
| Typical weekday | **60–110 MiB** |
| Month-end | 150–380 MiB |
| 1 Oct 2026 (filing deadline peak) | **597.6 MiB** |

September 2026 totalled **~2.7 GiB**; October tracked similarly. So:

**≈2–3 GB per month, ≈30 GB per year, compressed.**

At commodity object-storage rates that is **well under £1/month**, and five
years of accumulation is roughly the price of a coffee. **Storage is not the
constraint. It was never going to be.**

### Fact 3 — history is downloadable, so timing is not the issue — but *per-sector* fetching still fails

⚠️ **This fact replaced an incorrect one.** The original argument here was that
the 12-month window made delay fatal. It does not: the 2008–2025 archive is
downloadable whenever we want it.

The targeted approach still fails, on Fact 1 alone — **there is no way to
request one sector.** Whether we back-fill five years today or next year, each
monthly ZIP contains every company, and extracting "just grocery" means parsing
the whole file regardless.

It remains customer-facing. Onboard a borrower in an unseen sector:

| | Day one |
|---|---|
| Parse everything we download | Every sector's latest figure and one-year trend, immediately |
| Parse only known sectors | Re-download and re-parse 12 months of files for each new sector |

Since the bytes are already on disk and already decompressed during parsing,
extracting every sector costs compute once and saves re-doing it later.

### The design that honours the instinct

Jainam's goal — do not hoard what we do not need — is correct and is achieved a
different way:

1. **Download the monthly file** (we cannot filter it anyway)
2. **Parse it once**, extracting only the fields we need: turnover, profit,
   debt, SIC code, year end, comparatives
3. **Delete the raw ZIP**
4. Keep only the extracted figures — a small fraction of the raw size

**Result: complete history for every sector, and almost no stored bytes.** The
raw file is transient working data, not an archive.

`[ESTIMATE]` Parsed records are of the order of a few hundred bytes per company
against ~100 MB per raw daily ZIP. Measure it in the spike rather than trusting
this figure.

⚠️ **One caveat on deleting the raw file:** if the parser later turns out to
have a bug, we need the originals to re-parse. The historic archive probably
makes them re-downloadable, but that is unverified, so **retain raw ZIPs for a
rolling 12 months before deletion.** At pennies a month it is cheap insurance.

## The constraints that shape the build

**1. The REST API does not return parsed financials.** `[VERIFIED]` It returns
filing metadata and document links only. Balance sheet and P&L figures require
downloading the filing and parsing the iXBRL ourselves. The Document API is
rate-limited and does not scale for bulk work. **So the bulk files are the only
viable route, not the API.**

**2. No history back-fill is needed. The last 12 months is enough.**
`[revised 2026-12-17]` Jainam: *"why do we need back till 2008, we don't."*
Correct, and it goes further than that: we need no archive at all.

- **Every UK company files accounts once a year.** So the last 12 months of
  filings, which the *current* monthly page already holds, contains **every
  company's latest accounts**. That is the full industry figure.
- **Each filing also carries last year's numbers** (prior-year comparatives).
  So the same 12 months gives a **one-year trend** as well: "industry leverage
  went from 3.5x to 3.8x".

**So: download the last 12 months once, then each new month going forward.**
History builds itself from there. ⚠️ **Verify in the one-day spike** that the
prior-year figures are machine-readable in iXBRL, not just printed.

The historic archive (`historicmonthlyaccountsdata.html`, 2008–2025) stays
useful for one thing only: re-downloading originals if a parser bug forces a
re-parse. **It is not part of the plan.** The earlier "five-year back-fill,
150–250 GB" is withdrawn.

**3. Coverage is partial.** `[ESTIMATE, third-party]` Bulk XBRL is estimated at
**60–75%** of filings. Paper filings are excluded entirely. One older source put
iXBRL at ~97% of *electronically* filed accounts. Treat all of these as
estimates and **measure actual coverage per sector** before showing a benchmark.

**4. Staleness is 9–21 months.** Accounts are annual and filed up to 9 months
after year end. **Acceptable for a sector trend; useless for "how is the sector
doing this quarter".** Never imply the latter. Insolvency data, by contrast, is
monthly — so sector *distress* is near-current even when sector *financials* are
not.

**5. iXBRL tagging is inconsistent.** Companies tag the same concept
differently. A normalisation layer is required — the same lesson as the Phase 2
parser coordinate systems. Open-source extractors exist (e.g. `mrbrianevans/ch-xbrl`
produces long-format facts) and should be evaluated before writing our own, per
the standing rule on using a safe existing library.

## Build steps

**Once, at setup:**

1. **Company list.** Download Companies House basic company data: every company
   number with its SIC code.
2. **12 monthly accounts files.** Download the last 12 from the monthly accounts
   page. Each ZIP holds thousands of small files, one per company's accounts.
3. **Read the numbers.** From each file's iXBRL tags take turnover, operating
   profit, depreciation and amortisation, borrowings, cash, period end, and the
   prior-year figures. Evaluate `mrbrianevans/ch-xbrl` before writing our own.
4. **Keep usable companies.** Drop filings with no profit and loss (small and
   micro companies).
5. **Calculate per company.** Statutory EBITDA = operating profit +
   depreciation + amortisation. Leverage = (borrowings − cash) ÷ EBITDA. Margin.
6. **Group and take the median.** Group by SIC code and size band and take the
   **median**, so one very large or very odd company cannot skew the figure.
   Below the minimum company count, show nothing.
7. **Store.** Figures go into the shared read-only reference schema
   (`phase-3-data-layer.md`). Raw ZIPs go to cold storage for 12 months.

**Every month, on a schedule:** download the new month's file and repeat steps
3–6 for it only. A company that files again gets a newer figure; its older
years stay as history. Also download the Insolvency Service monthly tables.

**When a borrower reports:** look up its industry figure as at the test date,
compare, and freeze.

⚠️ **New risk found while writing these steps:** EBITDA is **not a line in UK
statutory accounts**, so it has to be built from components. Depreciation and
amortisation usually sit in the notes, and how reliably they are tagged in iXBRL
is unknown. **Add to the one-day spike:** for one sector, what share of filings
give a usable EBITDA, and not just turnover and profit?

## Who already does this

`[VERIFIED 2026-12-17]` **Moody's FAME** (formerly Bureau van Dijk) already sells
the data half of this feature. It covers UK and Irish companies using
information filed at Companies House, and its **peer comparison finds the 10
closest companies by size and UK SIC code**. Moody's is folding FAME into Orbis.

**So the industry data itself is not unique.** What we have not found anyone
doing is putting it **next to a covenant test**: the covenant-vs-statutory
EBITDA gap, refreshed every quarter, for small funds. ⚠️ Not found is not proof
of absence. Two uniqueness claims in this repo have already been wrong
(`../positioning/corrections-register.md` §1, §9).

**Three consequences:**

1. **Discovery question:** *"Do you use FAME or Orbis when you look at a
   borrower?"* If analysts already pull FAME peers by hand into covenant work,
   that is the exact pain this feature removes.
2. **Build or buy:** if the one-day spike shows iXBRL is too messy (especially
   EBITDA), licensing FAME data is the fallback. Price unknown, and it would
   bring back the paid-data counterparty risk rejected above, so free filings
   stay the first choice.
3. **University access:** FAME is widely available through UK university
   libraries, which is a cheap way to see what analysts see today. University
   licences are normally academic-use only, so **look, don't build on it.**

Sources: [Newcastle University FAME guide](https://libguides.ncl.ac.uk/company/fame) ·
[Cranfield: running a peer analysis in Fame](https://blogs.cranfield.ac.uk/library/peer-analysis-fame/) ·
[ICAEW: UK and Irish company reports](https://www.icaew.com/library/company-research/uk-and-irish-company-reports) ·
[Beauhurst on FAME and Orbis](https://beauhurst.com/blog/best-dun-bradstreet-alternatives-for-uk-company-intelligence/)

## Later: the same data at due diligence

`[Jainam 2026-12-17, not in scope yet]` Industry data also answers due diligence
questions before a loan is made: *"is this borrower's margin normal for
grocery?"* Jainam wants the two connected, so one borrower record runs from
diligence to repayment, and the diligence figures become the baseline that
covenant monitoring compares against.

This is the **Underwriting** module already listed as Planned in the README.
**Design consequence now:** don't tie industry figures to covenant tests only.
Keep them usable for a borrower that has no covenants yet.

## What Phase 8 delivers

A sector cohort built from SIC code plus size band, computed from harvested
iXBRL accounts, with **measured coverage shown alongside every comparison**, and
a monthly sector insolvency-rate series from the Insolvency Service.

The honest product statement: **"your borrower vs its UK sector, from public
filings, with the coverage and the lag shown."**

## Risk rating: 🟢 Low

No legal blocker, no permission needed, no critical mass required, no deadline,
free data, commercial use licensed. An ordinary data-pipeline project.

The remaining unknowns are both measurable: **how many companies per sector
yield clean figures**, and **whether iXBRL tagging is consistent enough** to
compare them fairly. Settle both with the one-day spike before promising
anything.

| Action | When |
|---|---|
| Download the last 12 months of accounts once, then each new month | Phase 8 — **no back-fill, no archive** |
| Parse on arrival, keep extracted figures, retain raw ZIPs 12 months only | Phase 8 |
| Harvest Insolvency Service SIC tables (back to 2015, available any time) | Phase 6 |
| Evaluate open-source iXBRL extractors before building one | Phase 8 |
| Measure real coverage per sector before shipping any comparison | Phase 8 |
| Store sector medians bitemporally, as at the borrower's test date | **Phase 3 schema** |
| Do **not** licence commercial market data | — rejected, see above |

## Sources

- [Accounts bulk files](https://chguide.co.uk/bulk-data/accounts/) and [Bulk Data products from Companies House](https://chguide.co.uk/bulk-data/) — daily/monthly windows, iXBRL formats, coverage estimates
- [Companies House makes XBRL accounts data available free of charge](https://www.xbrleurope.org/?p=347) — XBRL Europe
- [mrbrianevans/ch-xbrl](https://github.com/mrbrianevans/ch-xbrl) — open-source iXBRL fact extractor
- [Number of insolvencies by Standard Industrial Classification (FOI174)](https://assets.publishing.service.gov.uk/media/684fe6df77c424182b0c4e4e/FOI174_Response_-_Number_of_insolvencies_by_Standard_Industrial_Classification.pdf) — Insolvency Service: Table 1C / 4b, back to 2015, first-SIC-only caveat
- [Guide to insolvency statistics](https://gov.uk/government/publications/insolvency-statistics-policy-and-procedures/guide-to-insolvency-statistics) — publication lag and sourcing
- [Confirmed changes to company size thresholds from 6 April 2025](https://www.menzies.co.uk/expected-change-to-company-size-thresholds/) — size thresholds ⚠️ accountancy commentary; **verify against SI 2024/1303** before relying on it
- [UK Government confirms Companies House accounts and filing reforms will go ahead](https://icas.com/news-insights-events/news/practice/uk-government-confirms-companies-house-accounts-and-filing-reforms-will-go-ahead/) — ICAS: 1 April 2028 confirmed 9 June 2026, delayed from 1 April 2027
- [Important changes to how your company files accounts from April 2028](https://www.crowe.com/uk/insights/companies-house-reforms-2028-digital-filing-changes) — small-company P&L requirement, public-register opt-out, iXBRL mandate
- [Profitability of UK companies](https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/bulletins/profitabilityofukcompanies/apriltojune2025/pdf) — ONS, rejected as too coarse
- [Financial Modeling Prep alternatives](https://developer.stockfit.io/blog/financial-modeling-prep-alternatives) and [Alpha Vantage review](https://www.findmymoat.com/tools/alpha-vantage) — commercial display/redistribution requires a separate negotiated agreement ⚠️ third-party summaries, confirm with each vendor before relying on it
- [FTSE licence charges leave wealth managers seething](https://citywire.com/wealth-manager/news/ftse-license-charges-leave-wealth-managers-seething/a582836) — Citywire: ~£40,000 quoted to quote index values; fees scale with AUM and headcount
- [FTSE information provider additional terms](https://www.lseg.com/content/dam/ftse-russell/en_us/documents/other/information-provider-additional-terms-march.pdf) — LSEG: index values are proprietary, no further distribution without written consent
- [S&P study finds addbacks cloud EBITDA projections](https://pitchbook.com/news/articles/s-p-study-finds-addbacks-cloud-ebitda-projections-for-corporate-borrowers) — PitchBook on S&P: ~700 deals, 2.3/2.7 turn misses, 92% missed year one
- [Leveraged Finance: Adding Up — EBITDA Addback Study](https://www.spglobal.com/ratings/en/research/articles/240327-leveraged-finance-adding-up-ebitda-addback-study-shows-moderate-improvement-in-earnings-projection-accuracy-13045496) — S&P Global Ratings, the primary source ⚠️ **read this before quoting any add-back figure**
- [Report on Vulnerabilities in Private Credit](https://www.fsb.org/uploads/P060526.pdf) — FSB, 6 May 2026: headline leverage may be understated by EBITDA adjustments
- [Leveraged Loans and CLOs: Good Practices](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD766.pdf) — IOSCO FR03/2024: add-backs overstate EBITDA, understate leverage
- [Companies House accounts bulk data download page](https://download.companieshouse.gov.uk/en_accountsdata.html) — actual daily file sizes, 60-day window
- `phase-2-extraction-spike.md` — the add-back extraction ceiling this feature inherits
- `phase-1-covenant-engine.md` — bitemporal versioning, which the sector snapshot reuses
- `phase-8-benchmarking.md` — why cross-fund pooling was killed
- `phase-6-early-warning.md` — Companies House streaming, pairs with sector insolvency rates
