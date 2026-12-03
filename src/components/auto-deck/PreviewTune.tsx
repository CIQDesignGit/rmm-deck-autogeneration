"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@ciq-dev/ciq-design-system";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileUp,
  Flag,
  Loader2,
  Maximize2,
  Plus,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { SAMPLE_SLIDES } from "@/data/auto-deck";

type GenStatus = "idle" | "generating" | "ready";

const GEN_DURATION_MS = 4500;

const GEN_STEPS = [
  "Collecting Ally data",
  "Writing takeaways",
  "Building slides",
  "Running number checks",
] as const;

export function PreviewTune({ setupId }: { setupId: string }) {
  const [status, setStatus] = useState<GenStatus>("idle");
  const [genStep, setGenStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [tab, setTab] = useState<"skills" | "prompts" | "context">("skills");
  const [prompt, setPrompt] = useState("");
  const [compare, setCompare] = useState(false);
  const [skills, setSkills] = useState([
    {
      name: "Kellanova WBR voice",
      scope: "This customer",
      version: "v3",
      status: "Active" as const,
    },
    {
      name: "Budget pacing emphasis",
      scope: "This report",
      version: "v1 draft",
      status: "Draft" as const,
    },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status !== "idle") return;
    setGenStep(0);
    setProgress(0);
    setStatus("generating");

    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / GEN_DURATION_MS);
      setProgress(Math.round(t * 100));
      setGenStep(Math.min(GEN_STEPS.length - 1, Math.floor(t * GEN_STEPS.length)));
      if (t < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setStatus("ready");
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [status]);

  const slide = SAMPLE_SLIDES[slideIndex];
  const isGenerating = status === "generating";

  function handleUploadSkill(file: File | undefined) {
    if (!file) return;
    const base = file.name.replace(/\.(md|txt|json|skill)$/i, "");
    setSkills((current) => [
      {
        name: base || file.name,
        scope: "This report",
        version: "Uploaded",
        status: "Draft",
      },
      ...current,
    ]);
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-slate-100">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-700">
            Auto Deck · Preview & tune
          </p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-ink-primary">
            Sample deck
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-tertiary">
            <Sparkles className="size-3.5 text-brand-600" />
            Check the AI output here before send — this is the only review step
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <StatusPill status={status} />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <button
              type="button"
              onClick={() => setStatus("idle")}
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 font-medium text-ink-secondary hover:text-ink-primary disabled:opacity-40"
            >
              <RefreshCw className="size-3.5" />
              Regenerate
            </button>
            <button
              type="button"
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 font-medium text-ink-secondary hover:text-ink-primary disabled:opacity-40"
            >
              <ExternalLink className="size-3.5" />
              Open in Google Slides
            </button>
            <Link
              href={`/auto-deck/${setupId}/context`}
              className="font-medium text-ink-secondary hover:text-ink-primary"
            >
              View context request
            </Link>
          </div>
          {isGenerating ? (
            <Button size="sm" disabled>
              Generate PPT
            </Button>
          ) : (
            <Button asChild size="sm">
              <Link href={`/auto-deck/runs/run-${setupId}`}>Generate PPT</Link>
            </Button>
          )}
        </div>
      </header>

      <div className="grid min-h-0 flex-1 gap-3 overflow-hidden p-3 lg:grid-cols-[1fr_360px]">
        <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
            <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
              Sample, not sent
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
                disabled={slideIndex === 0 || isGenerating}
                onClick={() => setSlideIndex((i) => i - 1)}
              >
                <ChevronLeft className="size-4" />
              </button>
              <span className="min-w-[3.5rem] px-2 text-center text-xs font-medium tabular-nums text-ink-tertiary">
                {isGenerating ? "—" : `${slideIndex + 1} / ${SAMPLE_SLIDES.length}`}
              </span>
              <button
                type="button"
                className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
                disabled={
                  slideIndex === SAMPLE_SLIDES.length - 1 || isGenerating
                }
                onClick={() => setSlideIndex((i) => i + 1)}
              >
                <ChevronRight className="size-4" />
              </button>
              <button
                type="button"
                className="ml-1 rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
                aria-label="Full screen"
                disabled={isGenerating}
              >
                <Maximize2 className="size-4" />
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1">
            <div className="w-32 shrink-0 overflow-y-auto border-r border-slate-100 bg-slate-50/50 p-2">
              {isGenerating
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="mb-2 animate-pulse rounded-xl border border-transparent p-2"
                    >
                      <div className="mb-1.5 aspect-video rounded-md bg-slate-200/80" />
                      <div className="h-2 w-3/4 rounded bg-slate-200/80" />
                    </div>
                  ))
                : SAMPLE_SLIDES.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSlideIndex(index)}
                      className={[
                        "mb-2 w-full rounded-xl border p-2 text-left transition-colors",
                        index === slideIndex
                          ? "border-brand-600 bg-white shadow-xs ring-1 ring-brand-600/20"
                          : "border-transparent bg-transparent hover:border-slate-200 hover:bg-white",
                      ].join(" ")}
                    >
                      <div className="mb-1.5 aspect-video rounded-md bg-gradient-to-br from-slate-100 to-slate-200" />
                      <p className="truncate text-[10px] font-medium text-ink-secondary">
                        {index + 1}. {item.title}
                      </p>
                    </button>
                  ))}
            </div>

            <div className="flex min-w-0 flex-1 flex-col p-5">
              {isGenerating ? (
                <GenerationLoading stepIndex={genStep} progress={progress} />
              ) : (
                <>
                  <div className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-7 shadow-inner">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
                      Slide {slideIndex + 1}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink-primary">
                      {slide.title}
                    </h2>
                    <p className="mt-5 text-sm leading-6 text-ink-secondary">
                      {compare
                        ? "Previous version: flatter summary without evidence labels."
                        : slide.takeaway}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-tertiary">
                        AI takeaway
                      </span>
                      {slide.evidence.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700"
                        >
                          {chip}
                        </span>
                      ))}
                      {slide.flagged ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
                          <Flag className="size-3" />
                          Flagged
                        </span>
                      ) : null}
                      {slide.checked ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-success-50 px-2 py-0.5 text-xs font-medium text-success-600">
                          <CheckCircle2 className="size-3" />
                          Number check
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <label className="mt-3 flex items-center gap-2 text-xs text-ink-tertiary">
                    <input
                      type="checkbox"
                      checked={compare}
                      onChange={(event) => setCompare(event.target.checked)}
                    />
                    Show before / after (skill edit comparison)
                  </label>
                </>
              )}
            </div>
          </div>
        </section>

        <aside className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-100 px-3 pt-3 pb-0">
            <p className="mb-2.5 px-1 text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
              Tune
            </p>
            <div
              role="tablist"
              className="grid grid-cols-3 gap-0.5 rounded-lg bg-slate-100 p-0.5"
            >
              {(
                [
                  ["skills", "Skill files"],
                  ["prompts", "My prompts"],
                  ["context", "Context"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={[
                    "rounded-md px-2 py-2 text-center text-xs font-medium transition-colors",
                    tab === id
                      ? "bg-white text-ink-primary shadow-xs"
                      : "text-ink-tertiary hover:text-ink-secondary",
                  ].join(" ")}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-auto p-4">
            {tab === "skills" ? (
              <div className="space-y-3">
                <p className="text-xs leading-5 text-ink-tertiary">
                  Skill files change style and order only — not how numbers are
                  calculated or which checks run.
                </p>
                <div className="space-y-2">
                  {skills.map((skill) => (
                    <div
                      key={`${skill.name}-${skill.version}`}
                      className="rounded-xl border border-slate-200 px-3.5 py-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-ink-primary">
                          {skill.name}
                        </p>
                        <span
                          className={[
                            "rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase",
                            skill.status === "Active"
                              ? "bg-success-50 text-success-600"
                              : "bg-amber-50 text-amber-800",
                          ].join(" ")}
                        >
                          {skill.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-tertiary">
                        {skill.scope} · {skill.version}
                      </p>
                      <button
                        type="button"
                        className="mt-2 text-xs font-semibold text-brand-700 hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-1.5">
                    <Plus className="size-3.5" />
                    Create
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 gap-1.5"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FileUp className="size-3.5" />
                    Upload
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".md,.txt,.json,.skill"
                    className="hidden"
                    onChange={(event) => {
                      handleUploadSkill(event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="w-full text-center text-xs font-medium text-ink-tertiary hover:text-ink-secondary"
                >
                  Revert to default standard
                </button>
              </div>
            ) : null}

            {tab === "prompts" ? (
              <div className="space-y-3">
                <p className="text-xs leading-5 text-ink-tertiary">
                  Free-text guidance applied to this preview only.
                </p>
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  rows={7}
                  placeholder="Add free-text guidance for this preview…"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400"
                />
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => setStatus("idle")}
                  disabled={isGenerating}
                >
                  Save and regenerate
                </Button>
              </div>
            ) : null}

            {tab === "context" ? (
              <div className="space-y-3">
                <p className="text-xs leading-5 text-ink-tertiary">
                  Period-specific notes collected 24h before each scheduled run.
                  Standing notes from setup always apply.
                </p>
                <div className="rounded-xl border border-slate-200 px-3.5 py-3">
                  <p className="text-sm font-medium text-ink-primary">
                    Standing notes
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ink-tertiary">
                    From setup — used on every run until you edit them.
                  </p>
                </div>
                <Link
                  href={`/auto-deck/${setupId}/context`}
                  className="inline-flex text-xs font-semibold text-brand-700 hover:underline"
                >
                  Open context request →
                </Link>
              </div>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}

function GenerationLoading({
  stepIndex,
  progress,
}: {
  stepIndex: number;
  progress: number;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-6 px-2">
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50">
            <Loader2 className="size-5 animate-spin text-brand-600" />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-sm font-semibold text-ink-primary">
              Generating sample PPT
            </p>
            <p className="mt-0.5 text-xs text-ink-tertiary">
              A few seconds · sample only, not sent to subscribers
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium tabular-nums text-ink-tertiary">
            <span>{GEN_STEPS[Math.min(stepIndex, GEN_STEPS.length - 1)]}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand-600 transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ol className="mt-5 space-y-2">
          {GEN_STEPS.map((label, index) => {
            const done = index < stepIndex || progress === 100;
            const active = index === stepIndex && progress < 100;
            return (
              <li
                key={label}
                className={[
                  "flex items-center gap-2.5 text-xs",
                  done
                    ? "text-ink-secondary"
                    : active
                      ? "font-medium text-ink-primary"
                      : "text-ink-tertiary",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex size-5 shrink-0 items-center justify-center rounded-full text-[10px]",
                    done
                      ? "bg-success-50 text-success-600"
                      : active
                        ? "bg-brand-50 text-brand-700"
                        : "bg-slate-100 text-ink-tertiary",
                  ].join(" ")}
                >
                  {done ? (
                    <CheckCircle2 className="size-3.5" />
                  ) : active ? (
                    <Loader2 className="size-3 animate-spin" />
                  ) : (
                    index + 1
                  )}
                </span>
                {label}
              </li>
            );
          })}
        </ol>

        <div className="mt-6 space-y-2.5 rounded-xl border border-dashed border-slate-200 bg-slate-50/80 p-4">
          <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
          <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-slate-200" />
          <div className="mt-3 flex gap-2">
            <div className="h-5 w-16 animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-20 animate-pulse rounded bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: GenStatus }) {
  const map = {
    ready: {
      label: "Ready",
      className: "bg-success-50 text-success-600",
    },
    generating: {
      label: "Generating",
      className: "bg-brand-50 text-brand-700",
    },
    idle: {
      label: "Starting…",
      className: "bg-slate-100 text-ink-secondary",
    },
  } as const;
  const item = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${item.className}`}
    >
      {status === "generating" || status === "idle" ? (
        <Loader2 className="size-3 animate-spin" />
      ) : null}
      {item.label}
    </span>
  );
}
