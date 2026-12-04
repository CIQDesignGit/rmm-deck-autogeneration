"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@ciq-dev/ciq-design-system";
import {
  ChevronDown,
  Copy,
  ExternalLink,
  MoreHorizontal,
  Pause,
  Pencil,
  Play,
  Presentation,
  Search,
  Trash2,
} from "lucide-react";
import { PageHero } from "@/components/auto-deck/ui";
import {
  CUSTOMER_NAME,
  DRAFT_PPTS,
  PAST_DECKS,
  PAST_STATUS_STYLES,
  SCHEDULED_REPORTS,
  type DraftPpt,
  type PastDeckStatus,
  type ScheduledReport,
} from "@/data/auto-deck";

const PAGE_SIZE_OPTIONS = [5, 10, 20] as const;
type TabId = "schedules" | "drafts" | "past";
type PastStatusFilter = "all" | PastDeckStatus;

export function AutoDeckSchedules() {
  const [rows, setRows] = useState(SCHEDULED_REPORTS);
  const [drafts, setDrafts] = useState(DRAFT_PPTS);
  const [tab, setTab] = useState<TabId>("schedules");
  const [menuId, setMenuId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [pastStatusFilter, setPastStatusFilter] =
    useState<PastStatusFilter>("all");
  const [pastQuery, setPastQuery] = useState("");

  const [schedulePage, setSchedulePage] = useState(1);
  const [draftPage, setDraftPage] = useState(1);
  const [pastPage, setPastPage] = useState(1);
  const [schedulePageSize, setSchedulePageSize] = useState(5);
  const [draftPageSize, setDraftPageSize] = useState(5);
  const [pastPageSize, setPastPageSize] = useState(5);

  const emptySchedules = rows.length === 0;

  const filteredPast = useMemo(() => {
    const q = pastQuery.trim().toLowerCase();
    return PAST_DECKS.filter((deck) => {
      const matchesStatus =
        pastStatusFilter === "all" || deck.status === pastStatusFilter;
      const matchesQuery =
        !q ||
        deck.reportName.toLowerCase().includes(q) ||
        deck.period.toLowerCase().includes(q) ||
        deck.status.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [pastQuery, pastStatusFilter]);

  const scheduleTotalPages = Math.max(
    1,
    Math.ceil(rows.length / schedulePageSize),
  );
  const draftTotalPages = Math.max(1, Math.ceil(drafts.length / draftPageSize));
  const pastTotalPages = Math.max(
    1,
    Math.ceil(filteredPast.length / pastPageSize),
  );

  useEffect(() => {
    setSchedulePage(1);
  }, [schedulePageSize]);

  useEffect(() => {
    setDraftPage(1);
  }, [draftPageSize]);

  useEffect(() => {
    setPastPage(1);
  }, [pastPageSize, pastStatusFilter, pastQuery]);

  useEffect(() => {
    setSchedulePage((page) => Math.min(page, scheduleTotalPages));
  }, [scheduleTotalPages]);

  useEffect(() => {
    setDraftPage((page) => Math.min(page, draftTotalPages));
  }, [draftTotalPages]);

  useEffect(() => {
    setPastPage((page) => Math.min(page, pastTotalPages));
  }, [pastTotalPages]);

  const pagedSchedules = useMemo(() => {
    const start = (schedulePage - 1) * schedulePageSize;
    return rows.slice(start, start + schedulePageSize);
  }, [rows, schedulePage, schedulePageSize]);

  const pagedDrafts = useMemo(() => {
    const start = (draftPage - 1) * draftPageSize;
    return drafts.slice(start, start + draftPageSize);
  }, [drafts, draftPage, draftPageSize]);

  const pagedPast = useMemo(() => {
    const start = (pastPage - 1) * pastPageSize;
    return filteredPast.slice(start, start + pastPageSize);
  }, [filteredPast, pastPage, pastPageSize]);

  function togglePause(row: ScheduledReport) {
    setRows((current) =>
      current.map((item) =>
        item.id === row.id
          ? {
              ...item,
              paused: !item.paused,
              lastRunStatus: item.paused ? "Scheduled" : "Paused",
            }
          : item,
      ),
    );
    setMenuId(null);
  }

  function removeRow(id: string) {
    setRows((current) => current.filter((item) => item.id !== id));
    setConfirmDelete(null);
    setMenuId(null);
  }

  function removeDraft(id: string) {
    setDrafts((current) => current.filter((item) => item.id !== id));
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <PageHero
        eyebrow={`${CUSTOMER_NAME} · Presentations`}
        title="Presentations"
        description="Turn your Ally report into a shareable presentation — one combined file across the retailers you choose, even though this workspace defaults to Amazon US."
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/auto-deck/sample">View sample presentation</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/auto-deck/setup">
                <Presentation className="size-4" />
                Create presentation
              </Link>
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5">
        <div className="flex gap-1">
          {(
            [
              ["schedules", "Scheduled presentations", rows.length],
              ["drafts", "Drafts", drafts.length],
              ["past", "Past presentations", PAST_DECKS.length],
            ] as const
          ).map(([id, label, count]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setMenuId(null);
              }}
              className={[
                "relative px-3 py-3 text-sm transition-colors",
                tab === id
                  ? "font-semibold text-brand-700 after:absolute after:right-3 after:bottom-0 after:left-3 after:h-0.5 after:rounded-full after:bg-brand-600"
                  : "text-ink-tertiary hover:text-ink-secondary",
              ].join(" ")}
            >
              {label}
              <span className="ml-1.5 text-xs font-normal text-ink-disabled">
                {count}
              </span>
            </button>
          ))}
        </div>

        {tab === "past" ? (
          <div className="flex flex-wrap items-center gap-2 py-2">
            <label className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-ink-tertiary" />
              <input
                value={pastQuery}
                onChange={(event) => setPastQuery(event.target.value)}
                placeholder="Search past presentations"
                aria-label="Search past presentations"
                className="h-8 w-48 rounded-md border border-slate-200 bg-white pr-3 pl-8 text-xs text-ink-primary outline-none placeholder:text-ink-tertiary focus:border-brand-400 sm:w-56"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "All"],
                  ["Generated", "Generated"],
                  ["Failed", "Failed"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setPastStatusFilter(value)}
                  className={[
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    pastStatusFilter === value
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-ink-secondary hover:bg-slate-200",
                  ].join(" ")}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {tab === "schedules" ? (
        emptySchedules ? (
          <EmptySchedules />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1040px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-white text-left text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
                    <th className="px-5 py-2.5">Name</th>
                    <th className="px-4 py-2.5">Type</th>
                    <th className="px-4 py-2.5">Scope</th>
                    <th className="px-4 py-2.5">Cadence</th>
                    <th className="px-4 py-2.5">Next run</th>
                    <th className="px-4 py-2.5">Owner</th>
                    <th className="px-5 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedSchedules.map((row) => (
                    <ScheduleRow
                      key={row.id}
                      row={row}
                      menuId={menuId}
                      setMenuId={setMenuId}
                      onTogglePause={togglePause}
                      onDelete={() => setConfirmDelete(row.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <TablePagination
              page={schedulePage}
              pageSize={schedulePageSize}
              total={rows.length}
              onPageChange={setSchedulePage}
              onPageSizeChange={setSchedulePageSize}
            />
          </>
        )
      ) : null}

      {tab === "drafts" ? (
        drafts.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="mx-auto max-w-md text-sm leading-6 text-ink-secondary">
              Saved presentation setups that aren&apos;t scheduled yet appear
              here. Create a presentation to save a draft you can resume
              anytime.
            </p>
            <div className="mt-5">
              <Button asChild size="sm">
                <Link href="/auto-deck/setup">
                  <Presentation className="size-4" />
                  Create presentation
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
                    <th className="px-5 py-2.5">Name</th>
                    <th className="px-4 py-2.5">Type</th>
                    <th className="px-4 py-2.5">Scope</th>
                    <th className="px-4 py-2.5">Still needed</th>
                    <th className="px-4 py-2.5">Last edited</th>
                    <th className="px-4 py-2.5">Owner</th>
                    <th className="px-5 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedDrafts.map((draft) => (
                    <DraftRow
                      key={draft.id}
                      draft={draft}
                      onDelete={() => removeDraft(draft.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <TablePagination
              page={draftPage}
              pageSize={draftPageSize}
              total={drafts.length}
              onPageChange={setDraftPage}
              onPageSizeChange={setDraftPageSize}
            />
          </>
        )
      ) : null}

      {tab === "past" ? (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-[11px] font-semibold uppercase tracking-wide text-ink-tertiary">
                  <th className="px-5 py-2.5">Period</th>
                  <th className="px-4 py-2.5">Type</th>
                  <th className="px-4 py-2.5">Report</th>
                  <th className="px-4 py-2.5">Generated</th>
                  <th className="px-5 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {pagedPast.map((deck) => (
                  <tr
                    key={deck.id}
                    className="border-t border-slate-100 hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-3.5 font-medium text-ink-primary">
                      {deck.period}
                    </td>
                    <td className="px-4 py-3.5 text-ink-secondary">
                      {deck.type}
                    </td>
                    <td className="px-4 py-3.5 text-ink-secondary">
                      {deck.reportName}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-ink-secondary">
                      {deck.generatedAt}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${PAST_STATUS_STYLES[deck.status]}`}
                      >
                        {deck.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredPast.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-ink-tertiary"
                    >
                      No past presentations match this search or filter.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
          {filteredPast.length > 0 ? (
            <TablePagination
              page={pastPage}
              pageSize={pastPageSize}
              total={filteredPast.length}
              onPageChange={setPastPage}
              onPageSizeChange={setPastPageSize}
            />
          ) : null}
        </>
      ) : null}

      {confirmDelete ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
            <h3 className="text-base font-semibold text-ink-primary">
              Delete schedule?
            </h3>
            <p className="mt-2 text-sm leading-5 text-ink-secondary">
              This removes the schedule and stops future runs. Past
              presentations are kept.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setConfirmDelete(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeRow(confirmDelete)}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function EmptySchedules() {
  return (
    <div className="px-6 py-14 text-center">
      <p className="mx-auto max-w-md text-sm leading-6 text-ink-secondary">
        Create a presentation from your Ally report once, or schedule it on
        cadence. Select multiple retailers to produce one combined presentation
        — not a separate file per retailer.
      </p>
      <div className="mt-5 flex items-center justify-center gap-3">
        <Button asChild size="sm">
          <Link href="/auto-deck/setup">
            <Presentation className="size-4" />
            Create presentation
          </Link>
        </Button>
        <Link
          href="/auto-deck/sample"
          className="text-sm font-medium text-brand-700 hover:underline"
        >
          View sample presentation
        </Link>
      </div>
    </div>
  );
}

function ScheduleRow({
  row,
  menuId,
  setMenuId,
  onTogglePause,
  onDelete,
}: {
  row: ScheduledReport;
  menuId: string | null;
  setMenuId: (id: string | null | ((current: string | null) => string | null)) => void;
  onTogglePause: (row: ScheduledReport) => void;
  onDelete: () => void;
}) {
  return (
    <tr className="group border-t border-slate-100 hover:bg-slate-50/80">
      <td className="px-5 py-3.5">
        <Link
          href={`/auto-deck/${row.id}`}
          className="font-semibold text-ink-primary hover:text-brand-700"
        >
          {row.name}
        </Link>
      </td>
      <td className="px-4 py-3.5">
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-ink-secondary">
          {row.type}
        </span>
      </td>
      <td className="px-4 py-3.5 text-ink-secondary">{row.scopeSummary}</td>
      <td className="px-4 py-3.5 text-ink-secondary">{row.cadence}</td>
      <td className="px-4 py-3.5 font-medium text-ink-primary">{row.nextRun}</td>
      <td className="max-w-[140px] truncate px-4 py-3.5 text-xs text-ink-tertiary">
        {row.owner}
      </td>
      <td className="relative px-5 py-3.5 text-right">
        <div className="inline-flex items-center justify-end gap-0.5">
          <IconAction href={`/auto-deck/setup?id=${row.id}`} label="Edit setup">
            <Pencil className="size-3.5" />
          </IconAction>
          <IconAction
            href={`/auto-deck/runs/run-${row.id}`}
            label="Run now"
          >
            <Play className="size-3.5" />
          </IconAction>
          <button
            type="button"
            aria-label={`More actions for ${row.name}`}
            onClick={() =>
              setMenuId((current) => (current === row.id ? null : row.id))
            }
            className="inline-flex size-8 items-center justify-center rounded-md text-ink-tertiary hover:bg-white hover:text-ink-secondary"
          >
            <MoreHorizontal className="size-4" />
          </button>
        </div>
        {menuId === row.id ? (
          <div className="absolute right-5 z-20 mt-1 w-48 rounded-xl border border-slate-200 bg-white py-1 text-left shadow-md">
            <MenuItem href={`/auto-deck/${row.id}`} icon={ExternalLink}>
              Open
            </MenuItem>
            <MenuItem href={`/auto-deck/runs/run-${row.id}`} icon={Play}>
              Run now
            </MenuItem>
            <button
              type="button"
              onClick={() => onTogglePause(row)}
              className="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink-secondary hover:bg-slate-50"
            >
              {row.paused ? (
                <Play className="size-3.5" />
              ) : (
                <Pause className="size-3.5" />
              )}
              {row.paused ? "Resume" : "Pause"}
            </button>
            <MenuItem href={`/auto-deck/setup?id=${row.id}`} icon={Pencil}>
              Edit setup
            </MenuItem>
            <MenuItem
              href={`/auto-deck/setup?duplicate=${row.id}`}
              icon={Copy}
            >
              Duplicate
            </MenuItem>
            <button
              type="button"
              onClick={onDelete}
              className="flex w-full items-center gap-2 px-3 py-2 text-sm text-danger-600 hover:bg-red-50"
            >
              <Trash2 className="size-3.5" />
              Delete
            </button>
          </div>
        ) : null}
      </td>
    </tr>
  );
}

function DraftRow({
  draft,
  onDelete,
}: {
  draft: DraftPpt;
  onDelete: () => void;
}) {
  return (
    <tr className="group border-t border-slate-100 hover:bg-slate-50/80">
      <td className="px-5 py-3.5">
        <Link
          href={`/auto-deck/setup?id=${draft.id}`}
          className="font-semibold text-ink-primary hover:text-brand-700"
        >
          {draft.name}
        </Link>
      </td>
      <td className="px-4 py-3.5">
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-ink-secondary">
          {draft.type}
        </span>
      </td>
      <td className="px-4 py-3.5 text-ink-secondary">{draft.scopeSummary}</td>
      <td className="px-4 py-3.5 text-xs text-amber-800">{draft.missing}</td>
      <td className="px-4 py-3.5 text-ink-secondary">{draft.updatedAt}</td>
      <td className="max-w-[140px] truncate px-4 py-3.5 text-xs text-ink-tertiary">
        {draft.owner}
      </td>
      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center justify-end gap-1">
          <Button asChild variant="outline" size="sm">
            <Link href={`/auto-deck/setup?id=${draft.id}`}>Continue</Link>
          </Button>
          <button
            type="button"
            aria-label={`Delete draft ${draft.name}`}
            onClick={onDelete}
            className="inline-flex size-8 items-center justify-center rounded-md text-ink-tertiary hover:bg-red-50 hover:text-danger-600"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function TablePagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  const pages = buildPageList(page, totalPages);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-ink-secondary">
      <label className="inline-flex items-center gap-2">
        Rows per page
        <span className="relative inline-flex items-center">
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="h-8 appearance-none rounded-md border border-slate-200 bg-white py-1 pr-7 pl-2.5 text-xs font-medium text-ink-primary outline-none"
            aria-label="Rows per page"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 size-3 text-ink-tertiary" />
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <span className="tabular-nums">
          {start} – {end} of {total}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-ink-tertiary disabled:cursor-not-allowed disabled:opacity-40"
          >
            ‹
          </button>
          {pages.map((item, index) =>
            item === "ellipsis" ? (
              <span key={`e-${index}`} className="px-1 text-ink-tertiary">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                onClick={() => onPageChange(item)}
                className={[
                  "inline-flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 tabular-nums",
                  item === page
                    ? "bg-brand-600 text-white"
                    : "text-ink-secondary hover:bg-slate-100",
                ].join(" ")}
              >
                {item}
              </button>
            ),
          )}
          <button
            type="button"
            aria-label="Next page"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-ink-tertiary disabled:cursor-not-allowed disabled:opacity-40"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

function buildPageList(
  current: number,
  totalPages: number,
): Array<number | "ellipsis"> {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);
  if (start > 2) pages.push("ellipsis");
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}

function IconAction({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="inline-flex size-8 items-center justify-center rounded-md text-ink-tertiary opacity-70 hover:bg-white hover:text-ink-secondary group-hover:opacity-100"
    >
      {children}
    </Link>
  );
}

function MenuItem({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-3 py-2 text-sm text-ink-secondary hover:bg-slate-50"
    >
      <Icon className="size-3.5" />
      {children}
    </Link>
  );
}
