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
  Check,
  CheckCircle2,
  ChevronRight,
  FileUp,
  FolderOpen,
  Info,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import {
  ADDABLE_WIDGETS,
  AVAILABLE_RETAILERS,
  CUSTOMER_NAME,
  DEFAULT_SETUP,
  DEFAULT_SOURCE_REPORT_ID,
  getReportWidgets,
  getWidgetById,
  type ReportType,
  type SetupDraft,
} from "@/data/auto-deck";
import { SAVED_REPORTS } from "@/data/saved-reports";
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
  { id: "report", label: "Report", step: 1 },
  { id: "widgets", label: "Widgets", step: 2 },
  { id: "basics", label: "Basics", step: 3 },
  { id: "scope", label: "Scope", step: 4 },
  { id: "examples", label: "Examples", step: 5 },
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
  const [activeSection, setActiveSection] = useState<string>("report");
  const [previewError, setPreviewError] = useState<string[] | null>(null);
  const [addingWidget, setAddingWidget] = useState(false);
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
  const sourceReport =
    SAVED_REPORTS.find((report) => report.id === draft.sourceReportId) ??
    SAVED_REPORTS[0];
  const selectedWidgets = draft.widgetIds
    .map((id) => getWidgetById(id))
    .filter((widget): widget is NonNullable<typeof widget> => Boolean(widget));
  const availableToAdd = [
    ...getReportWidgets(draft.sourceReportId),
    ...ADDABLE_WIDGETS,
  ].filter(
    (widget, index, all) =>
      all.findIndex((item) => item.id === widget.id) === index &&
      !draft.widgetIds.includes(widget.id),
  );

  function selectSourceReport(reportId: string) {
    const report = SAVED_REPORTS.find((item) => item.id === reportId);
    const widgets = getReportWidgets(reportId);
    setDraft((current) => ({
      ...current,
      sourceReportId: reportId,
      widgetIds: widgets.map((widget) => widget.id),
      name: current.name.trim() ? current.name : (report?.title ?? ""),
    }));
    setPreviewError(null);
    setAddingWidget(false);
  }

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

  function linkReportsFolder() {
    update("reportsFolderLinked", true);
    update(
      "reportsFolderName",
      `${CUSTOMER_NAME} · Reports library`,
    );
  }

  function addExample(name: string) {
    update("attachments", [
      ...draft.attachments,
      { id: `file-${Date.now()}`, name },
    ]);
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
              Presentation · Setup · v{draft.version}
            </p>
            <h1 className="mt-1 truncate text-xl font-semibold tracking-tight text-ink-primary">
              {draft.name || "Create presentation from report"}
            </h1>
            <p className="mt-1 text-sm text-ink-tertiary">
              One combined presentation across the retailers you select · save
              anytime · preview before you schedule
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
              Preview presentation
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
            id="report"
            title="Source report"
            description="Choose the Ally report this presentation should be built from."
            complete={completion.report}
          >
            <div className="space-y-2">
              {SAVED_REPORTS.map((report) => {
                const selected = draft.sourceReportId === report.id;
                const widgetCount = getReportWidgets(report.id).length;
                return (
                  <button
                    key={report.id}
                    type="button"
                    onClick={() => selectSourceReport(report.id)}
                    className={[
                      "flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors",
                      selected
                        ? "border-brand-600 bg-brand-50/60 ring-1 ring-brand-600/15"
                        : "border-slate-200 bg-white hover:border-slate-300",
                    ].join(" ")}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink-primary">
                        {report.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-tertiary">
                        Updated {report.modifiedOn} · {widgetCount} widgets
                      </span>
                    </span>
                    {selected ? (
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-brand-700"
                        strokeWidth={2.5}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
            {sourceReport.href ? (
              <Link
                href={sourceReport.href}
                className="inline-flex text-xs font-semibold text-brand-700 hover:underline"
              >
                Open {sourceReport.title}
              </Link>
            ) : null}
          </FormSection>

          <FormSection
            id="widgets"
            title="Widgets in this presentation"
            description={`Each selected widget from ${sourceReport.title} becomes a slide. Add more if you need them.`}
            complete={completion.widgets}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-ink-tertiary">
                {selectedWidgets.length === 1
                  ? "1 widget included"
                  : `${selectedWidgets.length} widgets included`}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => setAddingWidget((open) => !open)}
                disabled={availableToAdd.length === 0 && !addingWidget}
              >
                <Plus className="size-3.5" />
                Add widget
              </Button>
            </div>

            {addingWidget ? (
              <div className="space-y-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/80 p-3">
                <p className="text-xs font-medium text-ink-secondary">
                  Choose a widget to include
                </p>
                {availableToAdd.length === 0 ? (
                  <p className="text-xs text-ink-tertiary">
                    All available widgets are already included.
                  </p>
                ) : (
                  availableToAdd.map((widget) => (
                    <button
                      key={widget.id}
                      type="button"
                      onClick={() => {
                        update("widgetIds", [...draft.widgetIds, widget.id]);
                        setAddingWidget(false);
                      }}
                      className="flex w-full items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left hover:border-brand-300"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-ink-primary">
                          {widget.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-tertiary">
                          {widget.kind} · {widget.detail}
                        </span>
                      </span>
                      <Plus className="mt-0.5 size-4 shrink-0 text-brand-700" />
                    </button>
                  ))
                )}
              </div>
            ) : null}

            {selectedWidgets.length === 0 ? (
              <Callout tone="warning">
                Select at least one widget to include in the presentation.
              </Callout>
            ) : (
              <ol className="space-y-2">
                {selectedWidgets.map((widget, index) => (
                  <li
                    key={widget.id}
                    className="flex gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold tabular-nums text-ink-secondary">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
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
                    <button
                      type="button"
                      aria-label={`Remove ${widget.title}`}
                      className="shrink-0 rounded-md p-1 text-ink-tertiary hover:bg-slate-100 hover:text-ink-secondary"
                      onClick={() =>
                        update(
                          "widgetIds",
                          draft.widgetIds.filter((id) => id !== widget.id),
                        )
                      }
                    >
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </FormSection>

          <FormSection
            id="basics"
            title="Basics"
            description="Name the presentation and choose the review cadence."
            complete={completion.basics}
          >
            <div>
              <FieldLabel required>Presentation name</FieldLabel>
              <Input
                value={draft.name}
                placeholder="e.g. Kellanova WBR — Core Search + DSP"
                onChange={(event) => update("name", event.target.value)}
              />
            </div>
            <div>
              <FieldLabel required hint="QBR arrives in a later phase.">
                Presentation type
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
            description="This workspace defaults to Amazon US — add retailers here to build one presentation across all of them."
            complete={completion.scope}
          >
            <div>
              <FieldLabel
                required
                hint="Amazon US is preselected from the workspace. Select additional retailers for a single cross-retailer presentation."
              >
                Retailers in this presentation
              </FieldLabel>
              <Callout tone="info">
                You get <strong>one combined presentation</strong> across the
                retailers you select — not a separate file per retailer.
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
                            : "Add to include in the same presentation"}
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
                      ? "1 retailer selected — add more for a cross-retailer presentation."
                      : `${draft.retailers.length} retailers · one combined presentation`}
                </p>
                <button
                  type="button"
                  className="text-xs font-semibold text-brand-700 hover:underline"
                  onClick={() => {
                    update(
                      "retailers",
                      AVAILABLE_RETAILERS.map((r) => r.id),
                    );
                  }}
                >
                  Select all retailers
                </button>
              </div>
            </div>
          </FormSection>

          <FormSection
            id="examples"
            title="Examples to learn from"
            description="Share past presentations and report folders so the output matches your voice, structure, and slide order."
            complete={completion.examples}
          >
            <Callout tone="info">
              <div className="flex items-start gap-2">
                <Sparkles className="mt-0.5 size-3.5 shrink-0" />
                <p>
                  The more examples you provide, the closer the presentation
                  matches how your team already writes and structures reviews.
                  Linking a reports folder is the fastest path.
                </p>
              </div>
            </Callout>

            <div className="rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-primary">
                    Link a reports folder
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ink-secondary">
                    Point us at the customer&apos;s reports library — we&apos;ll
                    learn from the presentations and reports already there.
                  </p>
                  {draft.reportsFolderLinked ? (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-success-600">
                      <CheckCircle2 className="size-3.5" />
                      Learning from {draft.reportsFolderName}
                    </p>
                  ) : null}
                </div>
                {draft.reportsFolderLinked ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      update("reportsFolderLinked", false);
                      update("reportsFolderName", "");
                    }}
                  >
                    Unlink
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    className="gap-1.5"
                    onClick={linkReportsFolder}
                  >
                    <FolderOpen className="size-4" />
                    Link reports folder
                  </Button>
                )}
              </div>
            </div>

            <div>
              <FieldLabel hint="Attach as many past decks as you can — voice, chart order, and takeaway style all improve with more references.">
                Example presentations
              </FieldLabel>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-ink-tertiary">
                  {draft.attachments.length === 0
                    ? "No examples yet — add a few strong references."
                    : draft.attachments.length < 3
                      ? `${draft.attachments.length} example${draft.attachments.length === 1 ? "" : "s"} · add more for a better match`
                      : `${draft.attachments.length} examples linked · great coverage`}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() =>
                    addExample(`Prior_WBR_${draft.attachments.length + 1}.pptx`)
                  }
                >
                  <FolderOpen className="size-4" />
                  Add from Drive
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() =>
                    addExample(
                      `Uploaded_example_${draft.attachments.length + 1}.pdf`,
                    )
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
              ) : (
                <p className="mt-3 rounded-xl border border-dashed border-slate-200 px-3.5 py-3 text-xs leading-5 text-ink-tertiary">
                  Tip: past WBRs and MBRs for this customer are the best
                  teachers — even 2–3 strong examples help.
                </p>
              )}
            </div>

            <div>
              <FieldLabel hint="Optional — promos, stock issues, or standing notes the agent should always know.">
                Standing notes
              </FieldLabel>
              <textarea
                value={draft.additionalContext}
                maxLength={CONTEXT_MAX}
                onChange={(event) =>
                  update("additionalContext", event.target.value)
                }
                rows={4}
                placeholder="Anything the agent should always know when writing this presentation…"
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
            description="Optional — turn on to run this presentation on a recurring cadence."
            complete={completion.schedule}
          >
            <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
              <span>
                <span className="block text-sm font-semibold text-ink-primary">
                  Recurring schedule
                </span>
                <span className="mt-0.5 block text-xs text-ink-tertiary">
                  Export this presentation once now, or schedule it to repeat.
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
            description="Who should receive the exported presentation."
            complete={completion.delivery}
          >
            <div>
              <FieldLabel hint="Optional — notified when the presentation is exported.">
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
                Preview presentation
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
  const sourceReportId = draft.sourceReportId || DEFAULT_SOURCE_REPORT_ID;
  const widgetIds =
    draft.widgetIds?.length > 0
      ? draft.widgetIds
      : getReportWidgets(sourceReportId).map((widget) => widget.id);
  return {
    ...DEFAULT_SETUP,
    ...draft,
    sourceReportId,
    widgetIds,
    reportsFolderLinked: Boolean(draft.reportsFolderLinked),
    reportsFolderName: draft.reportsFolderName ?? "",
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
  if (!draft.sourceReportId) missing.push("Source report");
  if (!draft.widgetIds.length) missing.push("At least one widget");
  if (!draft.name.trim()) missing.push("Presentation name");
  if (!draft.retailers.length) missing.push("At least one retailer");
  return missing;
}

function sectionCompletion(draft: SetupDraft): Record<string, boolean> {
  return {
    report: Boolean(draft.sourceReportId),
    widgets: draft.widgetIds.length > 0,
    basics: Boolean(draft.name.trim()) && draft.type !== "QBR",
    scope: draft.retailers.length > 0,
    examples:
      draft.reportsFolderLinked ||
      draft.attachments.length > 0 ||
      draft.additionalContext.trim().length > 0,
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
