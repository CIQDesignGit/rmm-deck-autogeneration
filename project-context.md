# Project context — RMM Auto Deck Creation

Source of truth for this prototype. Derived from `PRD-auto-deck-creation-full v 2` (Rajat Rath, Nov 26, 2026, Draft) plus the UX screen requirements captured in chat. Prefer this file over guessing.

## Product

**CommerceIQ > AllyAI > Media Agent (Retail Media Management) > Automated Reporting**

Auto Deck Creation drafts one combined WBR or MBR for a customer inside AllyAI Automated Reporting. It covers Search and DSP across retailers, labels every cause by its evidence, and checks every number.

**Targets:** final WBR in ≤2 hours; final MBR in ≤2.5 hours (from baselines of ~5h / ~7h).

**Copy rules:** "CommerceIQ" (never "CIQ"); "customers" (never "clients" or "users") in user-facing copy.

## Who this is for

| Persona | Job | Pain today |
|---|---|---|
| Retail media manager (CommerceIQ managed services) | Prepare and present WBR/MBR | Rewrites takeaways, merges separate Search/DSP/retailer decks by hand |
| Reviewer (CS lead) | Sign off before the customer sees it | Checks numbers by hand; can't see draft vs manager edits |
| Customer ecommerce / retail media lead | Explain performance to leadership | Numbers without drivers; one deck per channel |
| Customer leadership | Decide budget and priorities | Wants what happened / what drove it / what next on each slide |

## Problem

A customer cannot get one business review that covers all their retail media and explains what moved, unless a retail media manager builds it by hand. Decks are generated per retailer and ad type; AllyAI takeaways state movement without drivers; pacing is added manually; CSMs each use their own prompts.

## New flow (product)

1. CSM sets up the schedule (WBR/MBR; QBR later).
2. Agent asks for additional context 24h before the run.
3. Agent creates the deck in the customer's Google Slides folder and emails subscribers.
4. CSM edits; CS lead reviews; deck is published.
5. Before the next run, the agent learns from draft→final edits and updates skill files / prompts.

## Phases (PRD)

- **Phase 1:** Combined trustworthy draft across Search + Amazon DSP; evidence-labeled takeaways; pacing where AGOs manages budgets; chart standards; number check; PPT export; draft+final saved; scheduled generation + email.
- **Phase 2:** Action-item continuity; learning loop; QBRs.
- **Phase 3:** Customer self-serve.

## Prototype screens (this build)

Do **not** implement PPT slide generation output yet — preview UI only; output requirements come later.

### S1 — Reports list (Auto Deck schedules)

Scoped to a customer. Table of report schedules:

- Columns: name, type (WBR/MBR; QBR P2 disabled), scope summary, cadence, next run, last run status, owner
- Status chips: Scheduled, Awaiting context, Generating, Needs review, In review, Published, Failed, Blocked
- Primary CTA: **New scheduled report** (also reachable via **PPT** on Reports)
- Row actions: open, run now, pause/resume, edit setup, duplicate, delete (confirm)
- Secondary: Past decks (period, type, draft link, final link, reviewer, quality rating)
- Empty state: one-line explanation, one CTA, link to sample deck

### S2 — Setup wizard / schedule form

Single page with sections (or short stepper). Saves as draft; resumable.

**Fields:** customer (preselected), report name, type (WBR/MBR; QBR disabled "Coming later"), ad types (Search, DSP Amazon US only — others disabled with reason), retailers multi-select, deck mode (combined / separate; default combined when >1 source), Ally report link with validation + small coverage preview, existing decks (Drive picker / upload pptx|pdf|Slides), template (mapped or Default CommerceIQ; warn if no mapping), additional context + standing notes + character count, schedule (cadence, day, time, timezone, week start, plain-language period), output folder (Drive + permission check), subscribers (draft vs published), context reminder (fixed 24h, read-only), reviewer (CS lead).

**Behavior:** inline validation + missing-fields summary; Save then **Generate preview** as primary next; read-only coverage summary before save; edit after save creates a new setup version.

### S3 — Preview and tune

Two-pane: deck preview left, tune panel right.

- Generate sample deck with status (queued / generating / ready) + estimate
- Slide viewer: thumbnails, large slide, prev/next, fullscreen; label "Sample, not sent"
- Annotations: takeaway + evidence chips, flagged items, check badges
- Open in Google Slides, Regenerate
- Tune tabs: Skill files | My prompts | Context
- Standing notice: skill files change style/order only — not number calculation or checks
- Version history with restore; before/after toggle (assumption); revert to default

### S4 — Context request

Triggered 24h before scheduled run. In-app + email to CSM (Slack later).

- Report name, period, run time, countdown, standing context known
- Structured prompts: promos/events, stock, pricing, anything else
- Free text; "Nothing new"; Skip vs Add later distinct; attachments
- No-response behavior: open assumption (proceed with standing context vs hold-and-notify)
- Editable until run starts

### S5 — Run detail

Header: report, period, trigger, start, duration. Stepper: Collecting data → Writing takeaways → Building slides → Running checks → Saving → Delivering. Statuses: running / succeeded / succeeded with warnings / blocked / failed. Failure: reason, next step, retry, support. Links: draft deck, run log, inputs. Cancel / re-run.

## Assumptions flagged in UX

- Template: request-mapping action when no customer mapping exists
- Subscribers: who gets draft vs published is shown separately
- Context reminder channel: in-app + email; configurable later
- No-response path for context: needs PM decision
- Preview before/after toggle for skill edits

## Explicitly out of scope (for now)

- Real PPT / Google Slides generation and export quality
- QBR (P2)
- Display / DSP on non-Amazon retailers
- Budget pacing for Amazon DSP (no data)
- Model training on customer decks; learning across customers
- Real Google Drive OAuth (prototype uses picker stubs)

## Success looks like (prototype)

A CSM can open Reports → create / open an Auto Deck schedule → complete a draftable setup → generate a sample preview → understand context-request and run-detail states — without leaving the app.
