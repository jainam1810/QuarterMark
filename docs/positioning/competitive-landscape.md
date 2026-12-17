# Competitive landscape

Verified 2026-08-21 from vendor sites. Prices change — re-check before quoting externally.

## Who actually competes

| Product | Price | Market | Recalculates? |
|---|---|---|---|
| **ExactCov** | **$1,050/mo** (~£830) published, annual. GBP/EUR/USD. 7-day free trial. | UK & Europe | Yes, with PDF citations |
| **Aloan** | Custom quote. Anchored "below the fully loaded cost of one analyst" ($65–90k/yr). | **US banks, credit unions, CDFIs** | Yes, reconciles vs certificate |
| **Lumonic** (PitchBook/Morningstar) | Contact sales | Private credit | Yes |
| **CovenantIQ** | Contact sales. Holds SOC 2 Type II. | Banks + private credit funds | Yes |
| **Allvue / eFront** | Six figures ($50k–$300k+/yr) | Large funds | Covenants are one module |
| **73 Strings** | Enterprise | Largest funds | Valuation-led; covenant capability thin |

`[VERIFIED]` ExactCov and Aloan pricing from their own pricing pages. Allvue range from Aloan's
published competitive anchor. Lumonic and CovenantIQ do not publish.

## Reading of the field

**ExactCov is the direct competitor.** Same price band, same geography, publishes pricing, runs
a free trial. Founded ~July 2026 — the market is forming, not closed. Assume more entrants.

**Aloan is not a competitor.** It sells to US commercial lenders — community banks, credit
unions, CUSOs. Different buyer, different jurisdiction, different document style.

**Allvue remains the honest 10× comparison.** The "priced out of the small-fund segment"
argument holds against Allvue and eFront, and only against them.

**73 Strings' covenant capability is genuinely thin** `[VERIFIED 2026-08-04]`. Their public
surface is three modules — Value, Monitor, Extract — with valuation as the centre of gravity.
The strongest covenant claim found was one marketing line; no documented breach engine,
headroom model or forecasting.

## Named but not verified (2026-12-17)

An AI-generated market summary Jainam pasted names tools this document had not
covered. **Searches the same day could not confirm any of their features**, so
treat every line as a hypothesis until someone reads the vendor's own site.

| Tool | What the summary claims | Overlaps with our |
|---|---|---|
| **Levercon** | Works alongside the lender's existing Excel; checks certificates against the agreement; **calculates headroom and cure sizes**; traces inputs to document cells | "Sits alongside Excel", cushion, equity cure |
| **Resiliq** | Flags **covenant drift before test dates**; runs **interest rate shock** simulations | Forecasting, stress test |
| **Capsa AI** | Underwriting, extraction and monitoring in one workspace | Core loop, later Underwriting |
| **ArcaLabs** | Lifts covenant definitions from the agreement; recurring tests traced to clauses | Core loop |
| Alkymi, V7 Go | Document extraction with citations | Extraction only |

Levercon's site exists (it appeared in an earlier search as the author of a
vendor comparison page). Resiliq was already listed as unverified in
`../research/technical-research.md:627`.

**If these claims are true, forecasting, cure sizing and stress testing are not
unique one by one.** That matches the wording in `../build-plan/mvp-plan.md`:
the claim is the combination, on each contract's exact definitions, with
industry comparison, for small UK funds. None of the summaries mention industry
comparison or the add-back gap.

**To do before any pitch names a competitor:** read each vendor's site directly.

### Levercon and Resiliq, read directly (2026-12-17)

`[VERIFIED from their own sites]` Both are real. Both are **broader and
shallower on covenants** than the summary claimed.

| | **Levercon** (levercon.ai) | **Resiliq** (resiliq.com) |
|---|---|---|
| What it is | "The AI operating system for private lenders": portfolio management, investor DDQs, loan monitoring, reporting, origination | "The Quant & AI Platform for Private Markets": one of eight verticals is private credit |
| Company | Founders Cara Davies and Jake Carp; backed by Airtree; "lenders managing $30B+"; one named customer (Roadnight Capital) | Nydalen Technologies AS, Oslo; no customers, founders or funding named |
| Covenant extraction from agreements | Not stated; it tests against the lender's own model and definitions | **Yes**: extracts definitions, thresholds and schedules |
| Page citations | **Yes**, page level | Not stated |
| Headroom | Flags "narrowing headroom", no method given | Not mentioned |
| **Equity cure sizing** | **Not mentioned** (the summary was wrong) | Not mentioned |
| **Forecasting** | Not mentioned; backward trends only | Flags "covenant drift or breaches before test dates"; no method described |
| Step-down schedules | Not mentioned | Not mentioned |
| **Stress testing** | Not mentioned | **Yes**: rate shocks of +100 to +300 bps, recovery waterfalls |
| Excel | Spreads financials into the lender's existing models; no add-in or formula export | Not mentioned; spreadsheets are cast as the problem |
| **Industry comparison** | Not mentioned; compares borrowers within the fund's book | Generic "peer benchmarking", not credit-specific, no data source named |
| **Add-back gap** | Not mentioned | Sample screen shows add-backs; no comparison with accounts |
| Registry or early-warning alerts | Not mentioned | Not mentioned |
| UK signal | None stated | None; EU framing (GDPR, DORA) |
| Pricing | Not published | Tiers named, prices not visible |
| Security | SOC 2 Type II and ISO 27001 "under way" | Lists SOC 2 and ISO 27001 without saying they are held |

Not read: Levercon's privacy and trust sub-pages; Resiliq's pricing section
(loads by script) and other vertical pages. Features may exist that the sites
do not describe.

**What this means for us:**

1. **Stress testing is not unique.** Resiliq advertises rate shocks.
2. **Forecasting is claimed by Resiliq, without a method.** Ours shows
   step-downs, cushion, trend and cure separately, each with its working.
3. **Neither site mentions** step-downs, equity cure sizing, industry
   comparison from public filings, the add-back gap, registry alerts, or the
   UK. That is the space the MVP plan targets.
4. **Levercon is the nearest in spirit**: it fits around the lender's own
   models and has a named customer saying it went live in 4 weeks. It appears
   to rely on the lender's existing definitions, not extraction from the
   agreement.

### Capsa AI and ArcaLabs, read directly (2026-12-17)

`[VERIFIED from their own sites]`

| | **Capsa AI** (capsa.ai) | **ArcaLabs** (arcalabs.ai) |
|---|---|---|
| What it is | "The AI Platform for Private Capital": deal sourcing, due diligence, IC memos, NDA review, portfolio reporting | "The AI workspace for finance" (banking, PE, public markets, private credit). Says it is "not a portfolio or loan management system" |
| Company | Founded 2024, London and New York; press reports an $18M Series A; named customers Capital D, Quadriga Capital, Hannover Finanz | Palo Alto; pre-seed from Contrary; no customers named |
| Covenant work | In one article only: applies the agreement's own definitions, "flags add-back caps", shows the bridge from reported to covenant EBITDA. No monitoring page | Extracts tests, definitions and deadlines; recomputes leverage and coverage; **reruns the test on a schedule**; drafts a compliance certificate |
| Citations | Every figure links to its source passage | Clause level; click a figure to open the source line |
| Headroom, cure, forecast, step-downs, stress | Not mentioned | Not mentioned |
| Industry comparison | Compares with the firm's **own past deals** plus unnamed licensed data | Pulls "comparable credits" from **FactSet**, licence included per seat |
| Add-back gap, registry alerts, amendments | Not mentioned | Not mentioned |
| Other strengths | **Links one company across its legal, trading and deal names**; legal precedent review against terms the firm negotiated before; CRM, email and SharePoint connections; IC memo in the firm's Word template; consultants set it up | Underwriting memo in house style; real Excel and Word output with formulas; per-deal email address; reads the data room |
| Security | SOC 2 Type II; UK hosting offered; ICO registered | SOC 2 Type II; US hosted |

### Features these four have that our MVP plan lacks

Ranked by value to a small fund. See `../build-plan/mvp-plan.md`, "Added from
the competitor review".

| Feature | Who has it | Why it matters |
|---|---|---|
| **Quarterly monitoring note, drafted for sign-off** | Levercon, Resiliq, ArcaLabs (memos) | The analyst's real output each quarter is a written note, not a ratio. We compute every fact that goes in it |
| **Chasing borrowers** for reports, with reminders when overdue | Levercon | Pure time saving, which is the product's stated purpose |
| **Investor evidence** (DDQ answers, proof of monitoring) | Levercon | Matches our own positioning: the COO must show investors the fund monitors properly |
| **Email in**: a per-borrower address that files what arrives | ArcaLabs, Capsa | Removes the upload step; the README already promises it |
| **Terms compared with the fund's past deals** | Capsa | The covenant pattern library in the README; needs several agreements first |
| SOC 2 Type II | Capsa, ArcaLabs | Not a feature, but a sales gate we do not pass yet |

**Not one of the four mentions amendment and waiver tracking**, though the
market summary lists version drift after amendments as a core problem. The
README promises it and the MVP plan had left it out.

## Strategy

**Do not compete on price.** Decided 2026-08-21. A newer entrant will always undercut; cutting
each time is a spiral. Compete on service depth.

What "better service" means concretely — each of these must stay provable:

1. **UK/European document depth.** LMA-style agreements, Companies House, GBP/EUR. A US product
   adds a currency in a week; it does not learn UK facility drafting in a week.
   ⚠️ **This is the load-bearing assumption and it is still `[ASSERTED]`.** See `open-questions.md`.
2. **We build the covenant record during onboarding.** Most small funds have never had one
   structured. Absorbing that week of work is also what makes them dependent.
3. **Founder-level support.** An analyst emails and the person who built it replies the same
   hour. No enterprise vendor can match that, and small funds value it.
4. **Verifiable accuracy.** Every figure traces to a page. Not "trust the AI" — check the working.

## Technology is not the moat

Independent recalculation with citations is now table stakes (see `corrections-register.md` §1).
The defensible positions are the ones requiring data or time rather than code:
the covenant pattern library, and distribution into UK/European funds
before the US players arrive. This is a distribution race, not a technology race.

⚠️ **Cross-fund benchmarking was listed here as a moat and has been removed.**
Verified 2026-10-25: Allvue shipped it on 20 July 2026 with 50,000+ borrowers and
500+ contributing customers. On a realistic peer cohort (sector x EBITDA band)
we would reach **~4 borrowers per bucket** at 5 funds, where ~40 is wanted for a
p75. **It is off the roadmap, not a Year-3 item.** The early-warning value we
wanted from peer comparison is available at n=1 - trend breaks, add-back
inflation, forecast-vs-actual drift - and moves to Phase 6.

**What replaced it:** *industry* benchmarking - one borrower against its UK sector,
built from public Companies House filings and Insolvency Service sector data. No
permission needed from anyone, free, and buildable now. This is what Jainam meant by
benchmarking all along. See `../build-plan/phase-8-industry-benchmarking.md`. Also see
`../build-plan/phase-8-benchmarking.md` and `corrections-register.md` §9.
