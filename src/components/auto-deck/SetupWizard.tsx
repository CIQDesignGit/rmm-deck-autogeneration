"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@ciq-dev/ciq-design-system";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronRight,
  FileUp,
  FolderOpen,
  Info,
  Link2,
  Plus,
  X,
} from "lucide-react";
import {
  AD_TYPES,
  AVAILABLE_RETAILERS,
  CUSTOMER_NAME,
  DEFAULT_SETUP,
  PPT_SOURCE_REPORT,
  PPT_WIDGETS,
  type ReportType,
  type SetupDraft,
} from "@/data/auto-deck";
import {
  createSetup,
  duplicateSetup,
  getSetup,
  saveSetup,
} from "@/lib/setup-storage";
import {
  Callout,
  ChoiceCard,
  FieldLabel,
  FormSection,
} from "@/components/auto-deck/ui";

const CONTEXT_MAX = 2000;

const SECTIONS = [
  { id: "basics", label: "Basics", step: 1 },
  { id: "scope", label: "Scope", step: 2 },
  { id: "widgets", label: "Widgets", step: 3 },
  { id: "sources", label: "Sources", step: 4 },
  { id: "template", label: "Template", step: 5 },
  { id: "schedule", label: "Schedule", step: 6 },
  { id: "delivery", label: "Delivery", step: 7 },
] as const;

export function SetupWizard() {
  const router = useRouter();
  const params = useSearchParams();
  const [draft, setDraft] = useState<SetupDraft>(DEFAULT_SETUP);
  const [savedFlash, setSavedFlash] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("basics");
  const [previewError, setPreviewError] = useState<string[] | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = params.get("id");
    const dup = params.get("duplicate");
    if (dup) {
      const copied = duplicateSetup(dup) ?? createSetup();
      setDraft(normalizeDraft(copied));
    } else if (id) {
      setDraft(normalizeDraft(getSetup(id) ?? createSetup({ id })));
    } else if (!hydrated) {
      setDraft(normalizeDraft(createSetup()));
    }
    setHydrated(true);
  }, [params, hydrated]);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root || !hydrated) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = activeSection;
        let bestRatio = -1;
        for (const section of SECTIONS) {
          const ratio = ratios.get(section.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = section.id;
          }
        }
        if (bestRatio > 0) setActiveSection(bestId);
      },
      {
        root,
        rootMargin: "-12% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7, 1],
      },
    );

    SECTIONS.forEach((section) => {
      const el = root.querySelector(`#${section.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [hydrated]);

  function update<K extends keyof SetupDraft>(key: K, value: SetupDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setPreviewError(null);
  }

  const completion = useMemo(() => sectionCompletion(draft), [draft]);
  const doneCount = SECTIONS.filter((s) => completion[s.id]).length;

  function handleSave() {
    const next = saveSetup(draft);
    setDraft(next);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2000);
    return next;
  }

  function handleSaveAndPreview() {
    const gaps = validate(draft);
    if (gaps.length) {
      setPreviewError(gaps);
      return;
    }
    setPreviewError(null);
    const saved = handleSave();
    const withVersion = saveSetup({
      ...saved,
      version: saved.version + 1,
    });
    router.push(`/auto-deck/${withVersion.id}/preview`);
  }

  function validateAlly() {
    const url = draft.allyReportUrl.trim();
    const ok =
      url.includes("commerceiq") ||
      url.includes("ally") ||
      url.startsWith("http");
    update("allyValidated", ok && url.length > 8);
  }

  function addEmails(raw: string) {
    const emails = raw
      .split(/[\s,;]+/)
      .map((value) => value.trim())
      .filter((value) => value.includes("@"));
    update(
      "subscribers",
      Array.from(new Set([...draft.subscribers, ...emails])),
    );
    setEmailInput("");
  }

  function scrollTo(id: string) {
    const root = scrollRef.current;
    const target = root?.querySelector(`#${id}`);
    if (!root || !target) return;
    setActiveSection(id);
    const top =
      target.getBoundingClientRect().top -
      root.getBoundingClientRect().top +
      root.scrollTop -
      12;
    root.scrollTo({ top, behavior: "smooth" });
  }

  if (!hydrated) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-ink-tertiary">
        Loading setup…
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-slate-100">
      <header className="shrink-0 border-b border-slate-200 bg-white">
        <div className="flex flex-wrap items-start justify-between gap-3 px-6 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-700">
              Auto Deck · Generate PPT · v{draft.version}
            </p>
            <h1 className="mt-1 truncate text-xl font-semibold tracking-tight text-ink-primary">
              {draft.name || "Generate PPT from Ally report"}
            </h1>
            <p className="mt-1 text-sm text-ink-tertiary">
              One combined PPT across the retailers you select · save anytime ·
              preview before you schedule
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {savedFlash ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-success-600">
                <CheckCircle2 className="size-3.5" />
                Saved
              </span>
            ) : null}
            <Button variant="outline" size="sm" onClick={handleSave}>
              Save draft
            </Button>
            <Button
              size="sm"
              onClick={handleSaveAndPreview}
              className="gap-1.5"
            >
              Generate PPT preview
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="border-t border-slate-100 px-6 py-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {SECTIONS.map((section, index) => {
              const done = completion[section.id];
              const active = activeSection === section.id;
              return (
                <div key={section.id} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <span
                      className={[
                        "h-px w-3 shrink-0 sm:w-5",
                        done || completion[SECTIONS[index - 1].id]
                          ? "bg-success-200"
                          : "bg-slate-200",
                      ].join(" ")}
                      aria-hidden
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => scrollTo(section.id)}
                    aria-current={active ? "step" : undefined}
                    className={[
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition-colors",
                      active
                        ? "bg-slate-100 font-semibold text-ink-primary ring-1 ring-slate-200"
                        : done
                          ? "bg-success-50 font-medium text-success-600"
                          : "font-medium text-ink-tertiary hover:bg-slate-50 hover:text-ink-secondary",
                    ].join(" ")}
                  >
                    {done && !active ? (
                      <Check className="size-3" strokeWidth={2.5} />
                    ) : (
                      <span
                        className={[
                          "size-1.5 rounded-full",
                          active ? "bg-brand-600" : "bg-slate-300",
                        ].join(" ")}
                      />
                    )}
                    {section.label}
                  </button>
                </div>
              );
            })}
            <span className="ml-auto hidden shrink-0 text-[11px] tabular-nums text-ink-tertiary sm:inline">
              {doneCount}/{SECTIONS.length}
            </span>
          </div>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-auto px-4 pt-5 pb-6 sm:px-6"
      >
        <div className="mx-auto max-w-3xl space-y-8">
          <FormSection
            id="basics"
            title="Basics"
            description="Name the schedule and choose the review cadence."
            complete={completion.basics}
          >
            <div>
              <FieldLabel hint="Scoped to the current customer workspace.">
                Customer
              </FieldLabel>
              <Input value={draft.customer} disabled />
            </div>
            <div>
              <FieldLabel required>Report name</FieldLabel>
              <Input
                value={draft.name}
                placeholder="e.g. Kellanova WBR — Core Search + DSP"
                onChange={(event) => update("name", event.target.value)}
              />
            </div>
            <div>
              <FieldLabel required hint="QBR arrives in a later phase.">
                Report type
              </FieldLabel>
              <div className="grid gap-2 sm:grid-cols-3">
                {(["WBR", "MBR", "QBR"] as ReportType[]).map((type) => {
                  const disabled = type === "QBR";
                  return (
                    <ChoiceCard
                      key={type}
                      selected={draft.type === type}
                      disabled={disabled}
                      title={type}
                      description={
                        type === "WBR"
                          ? "Weekly business review"
                          : type === "MBR"
                            ? "Monthly business review"
                            : "Coming later"
                      }
                      badge={disabled ? "Phase 2" : undefined}
                      onClick={() => update("type", type)}
                    />
                  );
                })}
              </div>
            </div>
          </FormSection>

          <FormSection
            id="scope"
            title="Scope"
            description="This workspace defaults to Amazon US — add retailers here to generate one PPT across all of them."
            complete={completion.scope}
          >
            <div>
              <FieldLabel
                required
                hint="Amazon US is preselected from the workspace. Select additional retailers for a single cross-retailer PPT."
              >
                Retailers in this PPT
              </FieldLabel>
              <Callout tone="info">
                Auto Deck generates <strong>one combined PPT</strong> across the
                retailers you select — not a separate deck per retailer.
              </Callout>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {AVAILABLE_RETAILERS.map((retailer) => {
                  const checked = draft.retailers.includes(retailer.id);
                  const isWorkspaceDefault = retailer.id === "amazon";
                  return (
                    <label
                      key={retailer.id}
                      className={[
                        "flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 transition-colors",
                        checked
                          ? "border-brand-600 bg-brand-50/60 ring-1 ring-brand-600/15"
                          : "border-slate-200 bg-white hover:border-slate-300",
                      ].join(" ")}
                    >
                      <input
                        type="checkbox"
                        className="mt-1"
                        checked={checked}
                        onChange={() => {
                          const next = checked
                            ? draft.retailers.filter((id) => id !== retailer.id)
                            : [...draft.retailers, retailer.id];
                          update("retailers", next);
                          if (next.length > 1) update("deckMode", "combined");
                        }}
                      />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-ink-primary">
                            {retailer.label}
                          </span>
                          {isWorkspaceDefault ? (
                            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-tertiary">
                              Workspace default
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-tertiary">
                          {isWorkspaceDefault
                            ? "Included from Amazon US workspace"
                            : "Add to include in the same PPT"}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-ink-tertiary">
                  {draft.retailers.length === 0
                    ? "Select at least one retailer."
                    : draft.retailers.length === 1
                      ? "1 retailer selected — add more for a cross-retailer PPT."
                      : `${draft.retailers.length} retailers · one combined PPT`}
                </p>
                <button
                  type="button"
                  className="text-xs font-semibold text-brand-700 hover:underline"
                  onClick={() => {
                    update(
                      "retailers",
                      AVAILABLE_RETAILERS.map((r) => r.id),
                    );
                    update("deckMode", "combined");
                  }}
                >
                  Select all retailers
                </button>
              </div>
            </div>
            <div>
              <FieldLabel required>Ad types</FieldLabel>
              <div className="space-y-2">
                {AD_TYPES.map((ad) => {
                  const checked = draft.adTypes.includes(ad.id);
                  return (
                    <label
                      key={ad.id}
                      className={[
                        "flex items-start gap-3 rounded-xl border px-3.5 py-3 transition-colors",
                        ad.enabled
                          ? checked
                            ? "border-brand-600 bg-brand-50/60"
                            : "border-slate-200 bg-white hover:border-slate-300"
                          : "cursor-not-allowed border-slate-100 bg-slate-50 opacity-70",
                      ].join(" ")}
                    >
                      <input
                        type="checkbox"
                        className="mt-1"
                        disabled={!ad.enabled}
                        checked={checked}
                        onChange={() => {
                          if (!ad.enabled) return;
                          update(
                            "adTypes",
                            checked
                              ? draft.adTypes.filter((id) => id !== ad.id)
                              : [...draft.adTypes, ad.id],
                          );
                        }}
                      />
                      <span>
                        <span className="block text-sm font-semibold text-ink-primary">
                          {ad.label}
                        </span>
                        {ad.reason ? (
                          <span className="mt-0.5 block text-xs text-ink-tertiary">
                            {ad.reason}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div>
              <FieldLabel hint="Combined is recommended when more than one retailer is selected.">
                Deck mode
              </FieldLabel>
              <div className="grid gap-2 sm:grid-cols-2">
                <ChoiceCard
                  selected={draft.deckMode === "combined"}
                  title="One combined PPT"
                  description="Single deck covering every selected retailer and ad type"
                  onClick={() => update("deckMode", "combined")}
                />
                <ChoiceCard
                  selected={draft.deckMode === "separate"}
                  title="Separate PPTs"
                  description="One deck per ad type or retailer group"
                  onClick={() => update("deckMode", "separate")}
                />
              </div>
            </div>
          </FormSection>

          <FormSection
            id="widgets"
            title="Widgets in this PPT"
            description={`Each widget on ${PPT_SOURCE_REPORT.title} becomes one slide.`}
            complete={completion.widgets}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-ink-tertiary">
                Source report · {PPT_WIDGETS.length} widgets included
              </p>
              <Link
                href={PPT_SOURCE_REPORT.href}
                className="text-xs font-semibold text-brand-700 hover:underline"
              >
                Open {PPT_SOURCE_REPORT.title}
              </Link>
            </div>
            <ol className="space-y-2">
              {PPT_WIDGETS.map((widget, index) => (
                <li
                  key={widget.id}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold tabular-nums text-ink-secondary">
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-ink-primary">
                        {widget.title}
                      </span>
                      <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-tertiary">
                        {widget.kind}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-ink-tertiary">
                      {widget.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </FormSection>

          <FormSection
            id="sources"
            title="Ally report & existing decks"
            description="Validate the Ally source and optionally attach prior decks for style."
            complete={completion.sources}
          >
            <div>
              <FieldLabel hint="Optional — paste an Ally URL to validate coverage.">
                Ally report link
              </FieldLabel>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Link2 className="pointer-events-none absolute top-2.5 left-3 size-4 text-ink-tertiary" />
                  <Input
                    className="pl-9"
                    value={draft.allyReportUrl}
                    placeholder="Paste Ally report URL"
                    onChange={(event) => {
                      update("allyReportUrl", event.target.value);
                      update("allyValidated", false);
                    }}
                  />
                </div>
                <Button variant="outline" size="sm" onClick={validateAlly}>
                  Validate
                </Button>
              </div>
              {draft.allyValidated ? (
                <p className="mt-2 text-xs font-medium text-success-600">
                  Resolved for {CUSTOMER_NAME}. Detected sources:{" "}
                  {draft.adTypes.join(", ") || "none"} · retailers{" "}
                  {draft.retailers.length}.
                </p>
              ) : draft.allyReportUrl ? (
                <p className="mt-2 text-xs text-ink-tertiary">
                  Validate to confirm this report belongs to {CUSTOMER_NAME}.
                </p>
              ) : null}
            </div>
            <div>
              <FieldLabel hint="Optional — helps the agent match voice and structure.">
                Existing decks
              </FieldLabel>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() =>
                    update("attachments", [
                      ...draft.attachments,
                      {
                        id: `file-${Date.now()}`,
                        name: "Prior_WBR_Nov2026.pptx",
                      },
                    ])
                  }
                >
                  <FolderOpen className="size-4" />
                  Google Drive picker
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() =>
                    update("attachments", [
                      ...draft.attachments,
                      {
                        id: `file-${Date.now()}`,
                        name: "Uploaded_template.pdf",
                      },
                    ])
                  }
                >
                  <FileUp className="size-4" />
                  Upload pptx / pdf / Slides
                </Button>
              </div>
              {draft.attachments.length ? (
                <ul className="mt-3 space-y-1.5">
                  {draft.attachments.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                    >
                      <span className="font-medium text-ink-primary">
                        {file.name}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() =>
                          update(
                            "attachments",
                            draft.attachments.filter(
                              (item) => item.id !== file.id,
                            ),
                          )
                        }
                      >
                        <X className="size-4 text-ink-tertiary" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </FormSection>

          <FormSection
            id="template"
            title="Template & context"
            description="Pick a template and add standing notes the agent should always know."
            complete={completion.template}
          >
            <div>
              <FieldLabel>Template</FieldLabel>
              <div className="grid gap-2 sm:grid-cols-2">
                <ChoiceCard
                  selected={draft.template === "mapped"}
                  title="Customer mapped template"
                  description={`Use ${CUSTOMER_NAME}'s mapped layout`}
                  onClick={() => update("template", "mapped")}
                />
                <ChoiceCard
                  selected={draft.template === "default"}
                  title="Default CommerceIQ template"
                  description="Standard chart and slide order"
                  onClick={() => update("template", "default")}
                />
              </div>
              {!draft.hasTemplateMapping && draft.template === "mapped" ? (
                <div className="mt-3">
                  <Callout tone="warning">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                      <div>
                        No template mapping exists for {CUSTOMER_NAME}.{" "}
                        <button
                          type="button"
                          className="font-semibold underline"
                          onClick={() => update("hasTemplateMapping", true)}
                        >
                          Request mapping
                        </button>
                      </div>
                    </div>
                  </Callout>
                </div>
              ) : null}
            </div>
            <div>
              <FieldLabel hint="Promos, stock issues, events — carried into every run.">
                Additional context / standing notes
              </FieldLabel>
              <textarea
                value={draft.additionalContext}
                maxLength={CONTEXT_MAX}
                onChange={(event) =>
                  update("additionalContext", event.target.value)
                }
                rows={4}
                placeholder="Promos, stock issues, events the agent should always know…"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400"
              />
              <p className="mt-1 text-right text-xs tabular-nums text-ink-tertiary">
                {draft.additionalContext.length} / {CONTEXT_MAX}
              </p>
            </div>
          </FormSection>

          <FormSection
            id="schedule"
            title="Schedule"
            description="Optional — turn on to run this PPT on a recurring cadence."
            complete={completion.schedule}
          >
            <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
              <span>
                <span className="block text-sm font-semibold text-ink-primary">
                  Recurring schedule
                </span>
                <span className="mt-0.5 block text-xs text-ink-tertiary">
                  Generate this PPT once now, or schedule it to repeat.
                </span>
              </span>
              <Switch
                checked={draft.recurringEnabled}
                onCheckedChange={(checked) =>
                  update("recurringEnabled", checked)
                }
                aria-label="Enable recurring schedule"
              />
            </label>

            {draft.recurringEnabled ? (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <FieldLabel>Cadence</FieldLabel>
                    <Select
                      value={draft.cadence}
                      onValueChange={(value) =>
                        update("cadence", value as SetupDraft["cadence"])
                      }
                    >
                      <SelectTrigger className="h-10 w-full rounded-xl">
                        <SelectValue placeholder="Select cadence" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="biweekly">Biweekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {draft.cadence === "monthly" ? (
                    <div>
                      <FieldLabel>Day of month</FieldLabel>
                      <Input
                        value={draft.dayOfMonth}
                        onChange={(event) =>
                          update("dayOfMonth", event.target.value)
                        }
                      />
                    </div>
                  ) : (
                    <div>
                      <FieldLabel>Day of week</FieldLabel>
                      <Select
                        value={draft.dayOfWeek}
                        onValueChange={(value) => update("dayOfWeek", value)}
                      >
                        <SelectTrigger className="h-10 w-full rounded-xl">
                          <SelectValue placeholder="Select day" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                          ].map((day) => (
                            <SelectItem key={day} value={day}>
                              {day}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div>
                    <FieldLabel>Time</FieldLabel>
                    <Input
                      type="time"
                      value={draft.time}
                      onChange={(event) => update("time", event.target.value)}
                    />
                  </div>
                  <div>
                    <FieldLabel>Time zone</FieldLabel>
                    <Select
                      value={draft.timezone}
                      onValueChange={(value) => update("timezone", value)}
                    >
                      <SelectTrigger className="h-10 w-full rounded-xl">
                        <SelectValue placeholder="Select time zone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/Los_Angeles">
                          America/Los_Angeles (PT)
                        </SelectItem>
                        <SelectItem value="America/New_York">
                          America/New_York (ET)
                        </SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-2">
                    <FieldLabel>Week start</FieldLabel>
                    <div className="grid max-w-md gap-2 sm:grid-cols-2">
                      <ChoiceCard
                        selected={draft.weekStart === "monday"}
                        title="Monday"
                        onClick={() => update("weekStart", "monday")}
                      />
                      <ChoiceCard
                        selected={draft.weekStart === "sunday"}
                        title="Sunday"
                        onClick={() => update("weekStart", "sunday")}
                      />
                    </div>
                  </div>
                </div>
                <p className="flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-3 text-xs leading-5 text-ink-secondary">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                  <span>
                    Reporting period:{" "}
                    <strong>
                      {draft.weekStart === "monday" ? "Mon–Sun" : "Sun–Sat"}
                    </strong>
                    , ending the day before the run.
                  </span>
                </p>
              </>
            ) : null}
          </FormSection>

          <FormSection
            id="delivery"
            title="Delivery"
            description="Who should receive the generated PPT."
            complete={completion.delivery}
          >
            <div>
              <FieldLabel hint="Optional — notified when the PPT is generated.">
                Email recipients
              </FieldLabel>
              <SubscriberEditor
                emails={draft.subscribers}
                value={emailInput}
                onValueChange={setEmailInput}
                onAdd={() => addEmails(emailInput)}
                onRemove={(email) =>
                  update(
                    "subscribers",
                    draft.subscribers.filter((item) => item !== email),
                  )
                }
              />
            </div>
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-sm font-semibold text-ink-primary">
                Context reminder
              </p>
              <p className="mt-1 text-xs leading-5 text-ink-tertiary">
                Fixed at 24 hours before each run. Sent in-app and by email to
                the CSM. Not configurable in this release.
              </p>
            </div>
          </FormSection>
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-2">
          {previewError ? (
            <p className="text-xs text-amber-800">
              <span className="font-semibold">Complete these before generating:</span>{" "}
              {previewError.join(" · ")}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href="/">Cancel</Link>
            </Button>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handleSave}>
                Save draft
              </Button>
              <Button size="sm" onClick={handleSaveAndPreview}>
                Generate PPT preview
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function normalizeDraft(draft: SetupDraft): SetupDraft {
  const legacy = draft as SetupDraft & {
    draftSubscribers?: string[];
    publishSubscribers?: string[];
  };
  return {
    ...DEFAULT_SETUP,
    ...draft,
    subscribers:
      draft.subscribers ??
      Array.from(
        new Set([
          ...(legacy.draftSubscribers ?? []),
          ...(legacy.publishSubscribers ?? []),
        ]),
      ),
  };
}

function validate(draft: SetupDraft): string[] {
  const missing: string[] = [];
  if (!draft.name.trim()) missing.push("Report name");
  if (!draft.adTypes.length) missing.push("At least one ad type");
  if (!draft.retailers.length) missing.push("At least one retailer");
  if (draft.allyReportUrl.trim() && !draft.allyValidated)
    missing.push("Validate Ally report link (or clear it)");
  if (draft.template === "mapped" && !draft.hasTemplateMapping)
    missing.push("Template mapping (or switch to default)");
  return missing;
}

function sectionCompletion(draft: SetupDraft): Record<string, boolean> {
  return {
    basics: Boolean(draft.name.trim()) && draft.type !== "QBR",
    scope: draft.adTypes.length > 0 && draft.retailers.length > 0,
    widgets: true,
    sources: !draft.allyReportUrl.trim() || draft.allyValidated,
    template: !(draft.template === "mapped" && !draft.hasTemplateMapping),
    schedule: !draft.recurringEnabled
      ? true
      : Boolean(draft.cadence && draft.time && draft.timezone),
    delivery: true,
  };
}

function SubscriberEditor({
  emails,
  value,
  onValueChange,
  onAdd,
  onRemove,
}: {
  emails: string[];
  value: string;
  onValueChange: (value: string) => void;
  onAdd: () => void;
  onRemove: (email: string) => void;
}) {
  return (
    <div>
      <div className="flex gap-2">
        <Input
          value={value}
          placeholder="Add emails (comma or paste list)"
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onAdd();
            }
          }}
        />
        <Button type="button" variant="outline" size="sm" onClick={onAdd}>
          <Plus className="size-4" />
        </Button>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {emails.map((email) => (
          <span
            key={email}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-xs text-ink-secondary"
          >
            {email}
            <button type="button" onClick={() => onRemove(email)}>
              <X className="size-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
