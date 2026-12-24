/* The shape of what Zone Cleaning saves in localStorage under "zoneCleaning.v1".
   For autocomplete in VS Code only: the build ignores this file. */

/** One chore. A chore with `sub` is a group: its sub-chores are what get checked. */
interface Task {
  id: string;
  t: string;
  sub?: { id: string; t: string }[];
}

/** One zone, with its own copy of the lists (edit mode changes these). */
interface Zone {
  id: string;
  name: string;
  short: string;
  icon: string;
  color: string;
  daily: Task[];
  weekly: Task[];
}

/** Which chores are checked in the current period. `key` is the day ("2026-11-05") or the week's first day. */
interface Period {
  key: string;
  done: Record<string, true>;
}

interface AppState {
  zones: Zone[];
  /** zone id → the name typed in "Assigned to" */
  names: Record<string, string>;
  /** 0 = Sunday, 1 = Monday, 6 = Saturday */
  weekStart: number;
  daily: Period;
  weekly: Period;
  /** the zone tab that's open */
  active: string;
}
