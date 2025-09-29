import {
  ACTION_HISTORY_LOCAL_STORAGE_KEY,
  MAX_HISTORY_ITEMS_TO_DISPLAY,
} from "../constants";

export const recordActionToHistory = (action: string) => {
  const actionHistory = localStorage.getItem(ACTION_HISTORY_LOCAL_STORAGE_KEY);

  if (!actionHistory) {
    localStorage.setItem(
      ACTION_HISTORY_LOCAL_STORAGE_KEY,
      JSON.stringify({
        [new Date().toISOString()]: action,
      }),
    );

    return;
  }

  const parsed = JSON.parse(actionHistory);
  const keys = Object.keys(parsed);

  const handleRecordData = (oldData: { string: string }, newData: string) => {
    localStorage.setItem(
      ACTION_HISTORY_LOCAL_STORAGE_KEY,
      JSON.stringify({
        ...oldData,
        [new Date().toISOString()]: newData,
      }),
    );
  };

  if (keys.length < MAX_HISTORY_ITEMS_TO_DISPLAY) {
    handleRecordData(parsed, action);

    return;
  }

  const keyToDelete = keys.shift();

  if (keyToDelete) {
    delete parsed[keyToDelete];

    handleRecordData(parsed, action);
  }
};

export function getTimeAgo(iso: string): string {
  const now = new Date();
  const date = new Date(iso);
  if (isNaN(date.getTime())) throw new Error(`Invalid ISO date: ${iso}`);

  const diffMs = date.getTime() - now.getTime();
  const past = diffMs <= 0;
  const deltaSec = Math.floor(Math.abs(diffMs) / 1000);

  const MINUTE = 60;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;

  const plural = (n: number, unit: string) => `${n} ${unit}`;

  let value: number;
  let unit: "sec" | "min" | "h" | "d";

  if (deltaSec < MINUTE) {
    value = Math.max(0, deltaSec);
    unit = "sec";
  } else if (deltaSec < HOUR) {
    value = Math.floor(deltaSec / MINUTE);
    unit = "min";
  } else if (deltaSec < DAY) {
    value = Math.floor(deltaSec / HOUR);
    unit = "h";
  } else {
    value = Math.floor(deltaSec / DAY);
    unit = "d";
  }

  const core = plural(value, unit);
  if (value === 0) return "just now";
  return past ? `${core} ago` : `in ${core}`;
}

export const toNumber = (s: string, fallback = 0) => {
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
};

export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));
