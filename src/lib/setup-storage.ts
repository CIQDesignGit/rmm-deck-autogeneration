import { DEFAULT_SETUP, type SetupDraft } from "@/data/auto-deck";

const KEY = "rmm-auto-deck-setups";

function readAll(): Record<string, SetupDraft> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<
      string,
      SetupDraft
    >;
  } catch {
    return {};
  }
}

function writeAll(map: Record<string, SetupDraft>) {
  localStorage.setItem(KEY, JSON.stringify(map));
}

export function listSetups(): SetupDraft[] {
  return Object.values(readAll()).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
}

export function getSetup(id: string): SetupDraft | null {
  return readAll()[id] ?? null;
}

export function saveSetup(draft: SetupDraft): SetupDraft {
  const map = readAll();
  const next = {
    ...draft,
    updatedAt: new Date().toISOString(),
  };
  map[next.id] = next;
  writeAll(map);
  return next;
}

export function createSetup(partial?: Partial<SetupDraft>): SetupDraft {
  const id = `setup-${Date.now()}`;
  const draft: SetupDraft = {
    ...DEFAULT_SETUP,
    ...partial,
    id,
    updatedAt: new Date().toISOString(),
  };
  return saveSetup(draft);
}

export function duplicateSetup(id: string): SetupDraft | null {
  const existing = getSetup(id);
  if (!existing) return null;
  return createSetup({
    ...existing,
    name: `${existing.name || "Untitled"} (copy)`,
    version: 1,
  });
}
