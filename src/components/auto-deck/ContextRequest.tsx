"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@ciq-dev/ciq-design-system";
import { Clock, Paperclip, Sparkles } from "lucide-react";
import { Callout } from "@/components/auto-deck/ui";

export function ContextRequest({ setupId }: { setupId: string }) {
  const [nothingNew, setNothingNew] = useState(false);
  const [answers, setAnswers] = useState({
    promos: "",
    stock: "",
    pricing: "",
    other: "",
  });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="px-6 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-700">
            Presentation · Context
          </p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-ink-primary">
            Kellanova WBR — Core Search + DSP
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-secondary">
            <span>
              <span className="text-ink-tertiary">Period</span> · Dec 01 – Dec
              07, 2026
            </span>
            <span>
              <span className="text-ink-tertiary">Run</span> · Dec 08, 2026
              08:00 PT
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
              <Clock className="size-3.5" />
              23h 12m until run
            </span>
          </div>
        </div>
        <div className="border-t border-amber-100 bg-amber-50/70 px-6 py-2.5 text-xs text-amber-950">
          Sent 24 hours before the run · in-app + email to the CSM · editable
          until generation starts
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl flex-1 space-y-4 overflow-auto px-6 py-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-brand-600" />
            <h2 className="text-sm font-semibold text-ink-primary">
              What the agent already knows
            </h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
            {[
              "Standing notes from setup (last edited Dec 01)",
              "Prior skill file: Kellanova WBR voice v3",
              "Last exported presentation: Nov 24–30",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-2 rounded-lg bg-slate-50 px-3 py-2"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-500" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {submitted ? (
          <section className="rounded-2xl border border-success-200 bg-success-50 p-5">
            <p className="text-sm font-semibold text-success-600">
              Context saved
            </p>
            <p className="mt-1 text-sm text-success-600/80">
              You can edit until the run starts.
            </p>
            <div className="mt-4 flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSubmitted(false)}
              >
                Edit responses
              </Button>
              <Button asChild size="sm">
                <Link href={`/auto-deck/runs/run-${setupId}`}>View run</Link>
              </Button>
            </div>
          </section>
        ) : (
          <>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
                Structured prompts
              </p>
              <PromptBlock
                label="Promotions or events in the period"
                value={answers.promos}
                onChange={(value) =>
                  setAnswers((current) => ({ ...current, promos: value }))
                }
                disabled={nothingNew}
              />
              <PromptBlock
                label="Stock or availability issues"
                value={answers.stock}
                onChange={(value) =>
                  setAnswers((current) => ({ ...current, stock: value }))
                }
                disabled={nothingNew}
              />
              <PromptBlock
                label="Pricing changes"
                value={answers.pricing}
                onChange={(value) =>
                  setAnswers((current) => ({ ...current, pricing: value }))
                }
                disabled={nothingNew}
              />
              <PromptBlock
                label="Anything else"
                value={answers.other}
                onChange={(value) =>
                  setAnswers((current) => ({ ...current, other: value }))
                }
                disabled={nothingNew}
              />
            </div>

            <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink-secondary shadow-xs">
              <input
                type="checkbox"
                checked={nothingNew}
                onChange={(event) => setNothingNew(event.target.checked)}
                className="size-4"
              />
              Nothing new this period — proceed with standing context
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" size="sm" className="gap-1.5">
                <Paperclip className="size-3.5" />
                Attach promo calendar
              </Button>
            </div>

            <Callout tone="info">
              Open decision: if unanswered, either run with standing context and
              mark &quot;Generated without new context&quot;, or hold and remind.
              This prototype proceeds with standing context.
            </Callout>

            <div className="sticky bottom-0 flex flex-wrap gap-2 border-t border-slate-200 bg-slate-100/95 py-4 backdrop-blur">
              <Button size="sm" onClick={() => setSubmitted(true)}>
                Submit context
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/auto-deck/runs/run-${setupId}`}>Skip</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/auto-deck/${setupId}/preview`}>Add later</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PromptBlock({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <label className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <span className="text-sm font-semibold text-ink-primary">{label}</span>
      <textarea
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="Add notes for this period…"
        className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 disabled:bg-slate-50"
      />
    </label>
  );
}
