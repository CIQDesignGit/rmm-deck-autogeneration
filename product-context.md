# Product context

This file gives whoever (or whatever) is building this prototype the background needed to make good product decisions without asking every time. Detailed Auto Deck requirements live in `project-context.md` — read that first for screens S1–S5.

## About CommerceIQ

CommerceIQ is an AI-powered digital commerce platform. Products include Amazon Copilot, Digital Shelf Optimization, Retail Media Management (RMM), Content Agent, and Sales Agent. Use "CommerceIQ" (never "CIQ") and "customers" (never "clients" or "users") in any user-facing copy this prototype produces.

## The product area: Retail Media Management (RMM) / AllyAI Automated Reporting

This prototype sits outside RCA. It belongs to AllyAI Media Agent → Automated Reporting: AI-generated combined WBR/MBR decks across Search, Amazon DSP, and retailers.

## The primary user: retail media manager + CS lead reviewer

CommerceIQ managed-services retail media managers prepare WBRs/MBRs; CS leads review before the customer sees the deck. Customer ecommerce / retail media leads are readers (self-serve in Phase 3).

## Design language this prototype should read as

Clean, data-dense, trust-oriented. White surfaces, purple brand identity, subtle borders, restrained shadows. Built to hold a lot of information without feeling overwhelming — see `instructions.md`.

---

## This prototype

**Name:** RMM Auto Deck Creation

**One-line description:** AI-generated deck creation to combine presentations across retailers.

**Who is this for:** Retail media managers and CS lead reviewers on managed RMM accounts.

**Problem it solves:** Managers spend ~5h (WBR) / ~7h (MBR) rewriting takeaways and merging separate Search/DSP/retailer decks by hand.

**In scope:** Reports home with Auto Deck schedules (S1); setup wizard (S2); preview & tune (S3); context request (S4); run detail (S5). Existing Reports V2 dashboard remains as the Ally report destination.

**Explicitly out of scope:** Real PPT/Slides generation quality; QBR; non-Amazon DSP/Display; DSP pacing; cross-customer learning; real Drive OAuth.

**Success looks like:** A CSM can schedule a combined deck, complete a draftable setup, preview a sample, and understand context-request and run states in-product.

**Key flows to prototype:**
1. Reports → PPT / New scheduled report → Setup wizard → Generate preview
2. Context request 24h before run
3. Run detail with stepper and failure/success states
4. Open an Ally saved report (WBR dashboard) from Reports

**Existing designs/references:** PRD Auto Deck Creation v2; in-product Reports V2 screenshots.

**Known constraints:** PPT output content TBD. Week-start default and no-response context behavior are open PRD questions — see assumptions in `project-context.md`.
