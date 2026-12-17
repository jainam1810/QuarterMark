# QuarterMark

**Covenant intelligence for private credit funds.**

QuarterMark reads a fund's loan agreements, recalculates every covenant from the
borrower's own financial statements, compares each borrower with its industry,
and warns the fund before a borrower breaches.

---

## The problem

A private credit fund lends, say, £300m across 50 companies. Every loan carries
rules - *"debt must stay under 4× profit"*, *"interest cover must exceed 3×"* -
buried inside 200-page legal agreements.

Every quarter the fund has to check all of them. Many smaller funds still do this
by hand, in Excel:

| What goes wrong | Why it matters |
|---|---|
| **It eats time.** Chasing documents, finding numbers, retyping, recalculating. | Every loan, every quarter, rebuilt by hand. |
| **There's a blind spot.** Between quarterly reports, the fund has little to go on. | Companies don't fail on reporting dates. |
| **Excel shows a state, not a direction.** It answers *"have they breached?"*, never *"how fast are they heading there?"* | A borrower can drift toward the limit for three quarters while the sheet says "fine". |
| **Compliance can look healthier than the business.** Add-backs the agreement allows lift covenant profit above the profit in the accounts, so a borrower can pass while its real leverage climbs. | Across about 700 deals, S&P found leverage a year after closing was a median 2.3 turns higher than projected. |
| **One company, or the whole industry?** A fund holds only a few borrowers in each sector. | It can't tell whether one borrower is struggling or its whole industry is, and the right response to each is different. |

A missed breach is expensive. Waiving one typically costs the borrower a fee of a
quarter to a half percent of the loan, plus legal costs - and an awkward
conversation with the fund's own investors.

---

## How the platform works

The division of responsibility never changes:
**the fund owns the rules, the borrower owns the numbers, QuarterMark checks one against the other.**

### 1. Set up the loan - once

The fund uploads the credit agreement. AI extracts every covenant, every limit,
every test date, and - critically - the agreement's own **definitions** (what
exactly counts as "EBITDA" in *this* contract). An analyst reviews and approves.

Most small funds have never had their covenants organised in one structured
place. Building that record is part of onboarding.

### 2. Documents arrive and file themselves

The fund connects the mailbox or drive where borrowers send their reporting packs.
QuarterMark reads each document, recognises what it is and who it belongs to, and
files it against the right facility.

### 3. Extract the numbers - with provenance

QuarterMark pulls the raw figures out of the borrower's accounts - debt, cash,
operating profit, depreciation, adjustments - and shows **the page each number
came from**. Every figure is traceable back to the source document.

### 4. Recalculate independently, and show the working

QuarterMark recalculates every covenant itself, applying that contract's exact
definition, including caps and carve-outs. Every figure links to the page it
came from, and the whole calculation downloads as an Excel workbook with live
formulas, so the analyst can check the working in the tool they already use.

Each quarter that matches the borrower's own figure confirms QuarterMark has
read the agreement correctly. The underlying figures still come from the
borrower's accounts: QuarterMark checks the calculation, not the bookkeeping.

**History from day one.** Upload the agreement with the last eight compliance
certificates and QuarterMark rebuilds two years of covenant history the same
day, so trends and forecasts work from the first week, not after a year of new
quarters.

### 5. Show the trend, then forecast it

Every covenant carries its headroom history. The dashboard sorts worst-first and
shows direction - a borrower moving +0.80× over four quarters is a different
conversation from one sitting flat, even when both are technically compliant.

Then the look ahead. Each part is shown separately, never blended into one score:

- **Step-downs.** Many agreements tighten their limits on set dates. QuarterMark
  applies the future limit from the agreement's own schedule: *leverage steps
  down to 4.00× in Q4; at today's figures, headroom falls from 0.60× to 0.15×.*
- **Cushion.** *Profit can fall 16% before this covenant breaches.*
- **Trend.** *At this trajectory, this borrower breaches in about 75 days* -
  shown with its method, the quarters behind it, and a range.
- **Cure.** *If it does breach, about £3.1m of equity puts it right.*

Step-downs and cushion are arithmetic on the agreement itself; the trend is a
projection and says so. A 60–90 day runway is the difference between
renegotiating from strength and discovering a breach on the deadline.

### 6. Compare with the industry

Is this borrower struggling, or is its whole industry? QuarterMark compares each
borrower with every UK company in its industry, using public Companies House
accounts, and shows whether it is more leveraged than its peers and leaning
harder on add-backs than normal. More under *Industry comparison, and the
add-back gap* below.

### 7. Watch between reporting dates

Company filings are monitored daily. Not for fresh financials - private companies
file accounts annually, often abridged and late - but for **events**: a new charge
registered, a director resignation, accounts overdue, a winding-up petition in
The Gazette, insolvencies rising across the borrower's industry.

They arrive as one alert per borrower, next to the covenants they threaten, with
every reason linked to its source: *taking on new debt AND trending toward
breach - look now.*

### 8. Ask the whole book

*If profits fall 10% everywhere, who breaches? If rates rise 1%, whose interest
cover fails?* Answered across the whole book in seconds. AI turns the question
into a scenario; the covenant engine does the arithmetic.

### 9. Report

Regulatory and investor reports assemble from data already verified, with the
full approval history attached - who approved which figure, when, against which
version of the definition.

---

## Nothing is final until a human approves it

The standing promise is **"we automate most, track everything, and a human
approves"** - never *"100% automated"*.

Approval is a distinct permission from editing. Approving a covenant test
permanently records the approver's name, the exact figures, the definition
version in force, and every source page cited.

---

## Depth is the moat

The obvious features get QuarterMark into the market. The hard ones are what make
it difficult to copy - which is the point. If it were easy, anyone could build it.

**Table stakes.** Auto-filing, a red/amber/green dashboard, extraction, alerts,
an investor report. Necessary to be taken seriously; they differentiate nothing.

**Genuinely useful.** Building the covenant record a fund has never had. Tracking
amendments and side letters so the rule on screen is always the one currently in
force, with its full history behind it. Forecasting a breach 60–90 days out from
the borrower's own trend, rather than reporting it after the fact.

**Hard - where the moat starts.** Two-stage extraction: analyse the document's
structure first, then reason over each section. Independent recalculation.
Applying each contract's bespoke definitions correctly across hundreds of
agreements that share a skeleton and disagree on everything else.

**Very hard - the moat that lasts.**

- **Agentic monitoring.** Specialised agents that hand off to each other - one
  files, one extracts, one calculates, one watches trends, one watches public
  records - surfacing a single combined alert: *"this borrower is taking on new
  debt AND trending toward breach - look now."*
- **Industry comparison, and the add-back gap.** Is this borrower struggling, or
  is its whole industry? We answer that from **public UK data** - Companies
  House accounts and Insolvency Service figures for every company in the same
  trade - so it needs nobody's permission and no other fund's data.

  The comparison itself is ordinary; **the gap underneath it is not.** A
  borrower's covenant EBITDA is a negotiated figure with add-backs. The sector
  figure, taken from filed accounts, has none. Compare the two and you can see
  how hard a borrower is leaning on its add-backs - S&P found that leverage is
  understated by a median of **2.3 turns** after a year, and that heavier
  add-backs predict credit deterioration. A borrower can pass its covenant
  while being more leveraged than its sector *and* adjusting harder than
  normal. That takes the extraction engine to see, which is why it is here and
  not in the easy tier.
- **A covenant pattern library.** LMA agreements share a skeleton. Every
  corrected contract teaches the system another pattern, so more of each new
  agreement arrives already familiar. Patterns are learned; one fund's data is
  never exposed to another.
- **Plain-English portfolio questions.** *"If profits fall 10% everywhere, who
  breaches?"* - answered across the whole book in seconds, not in an afternoon
  of spreadsheet surgery.

The honest version: the first two tiers are copyable, and on day one there is no
moat at all. The last two compound, and only with customers. Converting a head
start into switching costs and a proprietary UK/European dataset is the actual
work - not the idea, and not the code.

---

## It sits alongside Excel, not against it

Excel is the real incumbent at this end of the market, and asking a fund to
abandon it on day one is how tools like this die.

QuarterMark imports an existing covenant spreadsheet, can watch a shared sheet
the fund carries on using, and exports back at any time. That removes the three
fears that kill adoption - re-entering everything, changing habits, being
trapped - and leaves the fund to migrate off the spreadsheet by choice, once the
automation has earned it.

---

## Modules

QuarterMark enters through covenant monitoring and is architected as the full
platform a credit fund runs on. Every module is declared in one registry, so
adding one is additive rather than invasive.

| Module | Status | What it does |
|---|---|---|
| **Dashboard** | Designed | Loan book at a glance; what needs attention today |
| **Portfolio** | Designed | Borrowers, facilities, loan structure |
| **Covenants** | Designed | Terms, recalculation, headroom trends, breach forecasting |
| **Documents** | Designed | Auto-filing, AI extraction with page-level provenance |
| **Early warning** | Designed | Daily public-record monitoring between reporting dates |
| **Reporting** | Designed | Regulatory and investor reporting |
| **Valuation** | Planned | Mark each position and evidence the mark |
| **Servicing** | Planned | Payment schedules, interest, drawdowns |
| **Underwriting** | Planned | Assess new loans with the same extraction engine |
| **Fund accounting** | Planned | Capital accounts, allocations, NAV |

Planned modules are shown rather than hidden - a fund choosing a platform is
buying a roadmap as well as a product.

---

## Who it's for

Small and mid-sized private credit funds - roughly £50m to £500m, 15 to 80 loans
- in the UK and Europe. Large enough to have a real covenant problem, too small
for the enterprise suites built for billion-pound managers.

Three people inside the fund feel three different pains:

- **The analyst** - the manual grind each quarter
- **The portfolio manager** - being blindsided by a borrower in trouble
- **The COO** - proving to investors and the regulator that the fund monitors properly

---

## Technology

Chosen so the platform can move between clouds without a rewrite.

| Layer | Choice |
|---|---|
| Language | TypeScript |
| Framework | Next.js (React) |
| Database | PostgreSQL |
| Document AI | Claude (Anthropic API; also available via AWS Bedrock and Microsoft Foundry) |
| Storage | S3-compatible, behind a single interface |
| Hosting | UK region; portable to AWS or Azure |

Every component is an open standard. Postgres is Postgres anywhere, Node.js runs
anywhere, and file storage sits behind one adapter - so moving to a client's
preferred cloud is a deployment change, not a rebuild.

**Design.** White and black with a restrained purple accent, in light and dark.
Two typefaces: Newsreader for display, Schibsted Grotesk for interface and
figures. Colour is reserved for meaning - compliance status is always carried by
an icon and a label as well, so it survives colour-blindness and monochrome
printing.

---

## Status

Early development. The design system, module registry, permission model and
formatting layer are in place. The MVP is being built forecasting-first: the
covenant engine with forecasting, then industry comparison, then the app around
them. See [the MVP plan](docs/build-plan/mvp-plan.md).

---

© Jainam Varia. All rights reserved.
