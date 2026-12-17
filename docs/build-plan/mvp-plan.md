# QuarterMark MVP plan

Written 2026-12-17. For Jai and Dev, the people building it.

This turns three months of research into one build plan. Every feature here
traces back to a phase document, a decision record, or something a fund said.
Where it doesn't, it says so.

## The goal

**A working product a credit analyst can use from start to finish on a real
agreement:** upload it, check what the AI read, approve it, test the quarter,
check the working in Excel, and see the borrower against its industry.

**Real, not mocked.** Trust is the product (`../positioning/customer-discovery.md`),
so the demo has to run on real documents and real arithmetic. A clickable
mock-up would prove nothing to a fund, an investor or a co-founder.

| Audience | What they need to see |
|---|---|
| **Fund analyst** | Time saved, and that every number can be checked |
| **Investor** | A working core, a clear edge over ExactCov and Lumonic, measured cost per agreement |
| **Co-founder** | An architecture worth building on |

## The demo: 10 steps

This is the spine of the MVP. Everything below exists to make these ten steps
work. The sample borrower is fictional and labelled as sample data; the
industry figures are real public data.

| # | What the analyst does | What QuarterMark does |
|---|---|---|
| 1 | Signs in | Shows the portfolio: each borrower's covenants with status in shape **and** text, so it still reads printed in greyscale |
| 2 | Adds a borrower by Companies House number | Fills in the company profile and industry code automatically |
| 3 | Uploads the facility agreement (PDF) | Stores it safely, checks it arrived whole |
| 4 | Waits a few minutes | AI finds the financial covenants, limits, test dates and the full EBITDA definition with every add-back and cap. **Every item cites its page** |
| 5 | Reviews each item beside its highlighted page | Lists any clause text it **couldn't place**. Blocks approval while any defined term is unresolved. Approving needs the **approve** permission, separate from edit. The approved version is locked |
| 6 | Uploads the quarterly compliance certificate (PDF) | Reads the figures, each with its page, for the analyst to confirm |
| 7 | Clicks "Run test" | Recalculates every covenant with exact decimal arithmetic. Pass / watch / breach, with headroom. **Checks the result against the borrower's own reported figure** |
| 8 | Clicks any number | Shows how it was built, down to the page it came from |
| 9 | Downloads the Excel workbook | **Live formulas with page references.** Change an input and the ratio moves. The rounding rule is printed in the file |
| 10 | Opens the borrower insight panel | Add-backs as a share of covenant EBITDA against the ~30% S&P median. Real leverage against the industry median. Companies House events next to the covenants they threaten |

Steps 1 to 9 are the core loop. Step 10 is what makes it "slightly better than
an MVP": the part no covenant tool we found shows.

## In the MVP

| Feature | Why it's in | Source |
|---|---|---|
| AI extraction with page citations | Biggest time saver | `phase-2-extraction-spike.md` |
| "Couldn't place" list + unresolved-term check | Catches the missing add-back no review screen can | `../decisions/0005-verification-model.md` |
| Review and approve, approve separate from edit | Trust comes first; already in `permissions.ts` | ADR 0005 |
| Covenant engine, exact decimals | The core job | `phase-1-covenant-engine.md` |
| Check against the borrower's own figure | Free accuracy check every quarter | ADR 0005 |
| Calculation trace to the page | Defensible to an investment committee | `phase-5-dashboard.md` |
| Excel backtest workbook | Trust *and* no change to how they work | ADR 0005, mechanism 6 |
| Portfolio overview | The first screen anyone sees | `phase-5-dashboard.md` |
| Add-back gap | Needs no outside data; S&P links heavy add-backs to deterioration | `phase-8-industry-benchmarking.md` |
| Industry comparison (a few sectors) | The edge over ExactCov and Lumonic | `phase-8-industry-benchmarking.md` |
| Companies House events on the borrower page | The alert next to the covenant, not in another inbox | `phase-6-early-warning.md` |

## Not in the MVP

| Feature | Why not yet | When |
|---|---|---|
| IC packs, LP reports | The Excel workbook covers the first need | After MVP (`phase-7-reporting.md`) |
| FCA FRAME return | Rules not final until around 2028 | Capture the fields now, build later |
| Excel compliance certificates | Unknown whether funds receive them (open question Q3) | When conversations answer Q3 |
| Monthly management accounts | Unknown whether funds receive them (Q4) | When conversations answer Q4 |
| News feed | Neither discovery call raised it | `phase-9-news-monitoring.md` |
| Underwriting / due diligence | Not in scope yet | After MVP; keep industry data usable for it |
| What-if questions, breach forecasting | Need the core first; forecasting would overclaim | Later |
| Streaming API, layout parser, SSO, SOC 2 | See the simplifications below | When a customer needs them |
| Cross-fund benchmarking | Dead | Never (`phase-8-benchmarking.md`) |

## Seven simplifications that cut work without cutting trust

1. **No layout parser.** Claude's citations give the page; the PDF viewer
   (pdf.js) finds and highlights the cited text on that page. That removes a
   whole integration and about $2 per agreement. **Limit:** text-based PDFs
   only. Scanned PDFs get a clear "not supported yet" message. Revisit if
   design partners send scans.
2. **Companies House by daily polling, not streaming.** The Public Data API
   allows 600 requests per 5 minutes, enough to poll hundreds of borrowers
   daily. The streaming API (two-connection limit, single consumer) waits.
3. **Industry comparison for 3 to 5 sectors only,** built by a script from the
   last 12 months of filings. The scheduled monthly pipeline comes later.
4. **The add-back gap ships regardless.** It needs no outside data, so it
   survives even if the industry spike disappoints.
5. **Three covenant types:** leverage, interest cover, cashflow cover.
   `[ASSERTED]` the most common maintenance covenants in UK lower mid-market
   lending. **Confirm against the corpus in Milestone 0.** Anything else lands
   in the "couldn't place" list for the analyst.
6. **Tenant boundary from day one, one or two tenants in use.** Retrofitting
   isolation is the expensive mistake (`phase-3-data-layer.md`).
7. **PDF certificates only,** until Q3 is answered.

## Milestones

Each one ends in something you can show. Order is deliberate: the riskiest
unknown first, the prettiest screen last.

### Milestone 0: foundations and two spikes (weeks 1 to 2)

| Task | Detail |
|---|---|
| Test harness and CI | Vitest, Playwright, GitHub Actions running tests, types, lint and `npm audit`. **Read the Next.js testing guides in `node_modules/next/dist/docs/` first** (`AGENTS.md`) |
| Corpus | 10 credit agreements with **maintenance** covenants, ideally some English-law, LMA-style. EDGAR full-text search first; `[UNVERIFIED]` how many English-law agreements it holds. **A design partner's redacted agreements beat anything public** |
| **Extraction spike** | Hand-annotate all 10 **before** running anything. Pass marks are already set in `phase-2-extraction-spike.md`. Also measure: citations together with strict tool output (it may not work), prompt caching, real cost per agreement, Opus 5.5 against Sonnet 5.5 |
| **iXBRL spike** (1 day) | One month of filings, 2 to 3 sectors. What share give a usable EBITDA (operating profit + depreciation + amortisation), borrowings and cash? Are prior-year figures tagged? |

**Gates, decided now:**

| Result | Decision |
|---|---|
| Definitions ≥ 0.70 | Build as planned |
| Definitions < 0.70 | Same MVP, pitched as a **review tool**: "you verify in minutes", never "AI extracts correctly" |
| iXBRL gives enough usable companies | Industry comparison stays in Milestone 4 |
| It doesn't | Ship the add-back gap only; industry comparison waits, or license Moody's FAME data |

**Show:** a measured accuracy number and a measured cost per agreement.

### Milestone 1: covenant engine and Excel workbook (week 3)

- Closed JSON AST with eight node types; `Money` in integer pence, `Ratio` in
  `decimal.js`; every result carries a trace (`phase-1-covenant-engine.md`)
- **Rounding policy written and tested**, including whether 4.4999 breaches a
  4.50x covenant. A missing input is never zero; it is INDETERMINATE
- Excel workbook generated **from the same AST** with ExcelJS. One definition,
  two renderers, never two implementations
- CI round-trip test: evaluate the workbook's formulas and compare with the
  engine. ⚠️ Check the formula evaluator's licence; HyperFormula is
  GPLv3-or-commercial

**Show:** a definition and inputs in; a result, its trace, and a workbook that
recalculates in Excel.

### Milestone 2: data layer, upload, extraction, review (weeks 4 to 5)

| Task | Detail |
|---|---|
| Host decision | **Recommendation: AWS London.** Its upload constraints (S3 POST policy) and malware scanning price (GuardDuty, $0.09/GB) are verified; the Azure equivalents are not (`0002-hosting-and-costs.md`). Develop locally on Docker Postgres with a filesystem storage adapter. **Open the AWS account at Milestone 5, not now**: it self-closes six months after opening |
| Auth decision | Check candidates against Next.js 16.3 before choosing. Criteria: MFA, no lock-in, SSO possible later |
| Schema | Schema-per-tenant with grants; `search_path` set per transaction; shared read-only reference schema for industry data; versioned covenant definitions with the `btree_gist` exclusion constraint; page citation **per input figure**; append-only, hash-chained, partitioned audit trail. Capture the later-phase fields now (list in `README.md`) |
| Upload | Presigned **POST** with size, type and key enforced; keys generated on the server; stored size checked against declared size before extraction. **Malware scanning before any real client document** |
| Extraction and review | Extraction job, review queue, "couldn't place" list, unresolved-term check, approve permission |
| Security agent | Attacks 1 to 7 from `phase-3-data-layer.md`, reports broken or not broken |

**Show:** upload a real agreement, review it, approve it.

### Milestone 3: the quarterly test (week 6)

- Certificate upload, figure extraction, analyst confirms
- Run the test, check against the borrower's own figure, freeze the inputs
- Trace screen, Excel download, portfolio overview
- Playwright end-to-end test of the whole path. Async Server Components can't
  be unit tested (`phase-5-dashboard.md`), so keep the logic in plain functions

**Show:** the full core loop, steps 1 to 9.

### Milestone 4: the edge (weeks 7 to 8)

- **Add-back gap** from the approved definition and the certificate
- **Industry comparison:** script downloads the last 12 months of filings,
  reads the numbers, builds medians for the chosen sectors by industry code
  and size. Industry figure **frozen at the test date**, its year printed,
  coverage shown, nothing shown below the minimum company count
- **Companies House events:** daily polling of charges, officers, filing
  history and insolvency for each borrower, shown on the borrower page
- Stretch: monthly sector insolvencies from the Insolvency Service

**Show:** step 10, the panel no covenant tool we found shows.

### Milestone 5: demo-ready (weeks 9 to 10)

- Open the AWS account and deploy. Demo tenant with labelled sample data; a
  design partner tenant if there is one
- Full security agent pass, `npm audit`, greyscale print test,
  `prefers-reduced-motion` check
- One demo script with three emphases: analyst, investor, co-founder

**Show:** a URL.

`[ESTIMATE]` **9 to 10 weeks for one full-time developer working with Claude
Code.** The biggest swing factor is Milestone 0: the corpus and the accuracy
number.

## Parallel track: the 10 conversations

**Not a blocker; building starts now.** But the answers change Milestones 3 and
4, so keep the LinkedIn messages going (`../positioning/customer-discovery.md`):

| Answer | Changes |
|---|---|
| Certificates arrive as Excel (Q3) | A second ingestion path |
| Borrowers send monthly accounts (Q4) | Monthly updates for the borrower rows |
| They already use FAME or Red Flag Alert | Lead with the connection, not the data |
| **Someone agrees to be a design partner** | **The best corpus there is, and the best demo** |

## Rules for every milestone

- **Test first**, unit and integration tests, CI green before merging
- **The security agent attacks every feature** and reports whether it broke it
- **A proven library** over hand-rolled code, unless the library is the risk
  (the reason the engine is ours, not mathjs)
- **Read the Next.js docs in `node_modules`** before writing Next.js code
- No `Co-Authored-By` trailers; no em dashes in the README

## Traps already found

Each one fails silently and passes a happy-path test.

| Trap | Where it's handled |
|---|---|
| Next.js proxy truncates large uploads without an error | Milestone 2, size check |
| A presigned PUT can't enforce size or type | Milestone 2, presigned POST |
| A browser-chosen file key can overwrite another fund's file | Milestone 2, server keys |
| Table owners bypass row security; `search_path` isn't a boundary; pooled connections carry it over | Milestone 2, grants and per-transaction path |
| Unique and foreign keys can reveal another tenant's data exists | Milestone 2, uniqueness within a tenant |
| Citations and structured output can't share one request | Milestone 0, spike |
| Excel's floating point disagrees with our decimals | Milestone 1, rounding policy |
| Covenant EBITDA and filed-accounts EBITDA are different numbers | Milestone 4, two columns, never crossed |
| The industry figure moves after a report is shown | Milestone 4, frozen at test date |
| Colour-only status vanishes in greyscale | Milestone 3, shape and text |

## Cost to run

`[ESTIMATE]` until Milestone 0 measures it.

| Item | Cost |
|---|---|
| Claude, per agreement | About £1 (no layout parser) |
| Claude, per certificate | Pennies |
| Companies House, Insolvency Service | Free |
| Storage | Pennies a month |
| Hosting | A small database and app server; price it at Milestone 5 |

## Decisions for Jai

| # | Decision | Recommendation |
|---|---|---|
| 1 | Host | AWS London, for the verified reasons above |
| 2 | Auth | Decide in Milestone 2, after checking candidates |
| 3 | AI model | Claude Opus 5.5 by default; the spike measures whether Sonnet 5.5 is as accurate for less. **Your call once the numbers exist** |
| 4 | Which 3 to 5 sectors | Where target funds actually lend; their portfolio pages will show it |
| 5 | Who builds what | Does Dev write code, or own the conversations? |

## What success looks like

- A measured accuracy number and a measured cost per agreement
- The ten demo steps running on a real agreement, at a URL
- An analyst at a target fund watching it on **their own redacted agreement**
  and saying the review step was faster than reading the contract

## Related

`README.md` (the phase index) · `how-it-all-fits-together.md` (the flow in
plain English) · `../decisions/0005-verification-model.md` (how a fund gets to
100%) · `../open-questions.md`
