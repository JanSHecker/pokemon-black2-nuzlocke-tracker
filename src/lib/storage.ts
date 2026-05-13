import type { TrackerState } from "@/lib/domain/types";

const STORAGE_KEY = "pokemon-black2-nuzlocke-tracker";

export const EMPTY_TRACKER_STATE: TrackerState = {
  players: [],
  sessions: [],
};

export function loadTrackerState(): TrackerState {
  if (typeof window === "undefined") {
    return EMPTY_TRACKER_STATE;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return EMPTY_TRACKER_STATE;
  }

  try {
    const parsed = JSON.parse(raw) as TrackerState;

    return {
      players: parsed.players ?? [],
      sessions: parsed.sessions ?? [],
    };
  } catch {
    return EMPTY_TRACKER_STATE;
  }
}

export function saveTrackerState(state: TrackerState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
