import { STATUS_STYLES, type ScheduleStatus } from "@/data/auto-deck";

export function StatusChip({ status }: { status: ScheduleStatus }) {
  return (
    <span
      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
