/**
 * Dev only. Nothing runs on import, so Vite drops it all from a build. It is
 * built on top of the services, like the rest of the host
 */
import { Temporal } from "temporal-polyfill";

import { service as cycles } from "@/services/cycles/service";
import { service as store } from "@/services/store/service";
import { localDateToTimestamp } from "@/utils/dates";

/**
 * A place in the cycle, and how many days ago the last cycle started to put
 * today there. With the median algorithms the cycle is 28 days, the period is
 * 5 and ovulation is on days 12 to 15
 */
export const PRESETS = [
  { name: "menstrual", label: "Menstrual", daysSinceStart: 1 },
  { name: "follicular", label: "Follicular", daysSinceStart: 8 },
  { name: "ovulation", label: "Ovulation", daysSinceStart: 13 },
  { name: "luteal", label: "Luteal", daysSinceStart: 20 },
  { name: "period-in-2-days", label: "Period in 2 days", daysSinceStart: 26 },
  { name: "period-tomorrow", label: "Period tomorrow", daysSinceStart: 27 },
  { name: "period-today", label: "Period today", daysSinceStart: 28 },
  { name: "period-late", label: "Period late", daysSinceStart: 30 },
] as const;

type Preset = (typeof PRESETS)[number]["name"];

/**
 * The finished cycles before the last one, newest first, repeated as often as
 * needed. Both average 28 days and periods of 5 days (`varied` when the count
 * is a multiple of 3), the same as the medians of the algorithms
 */
const HISTORIES = {
  regular: [{ length: 28, period: 5 }],
  varied: [
    { length: 28, period: 5 },
    { length: 26, period: 6 },
    { length: 30, period: 4 },
  ],
};

type Variation = keyof typeof HISTORIES;

export const setPreset = async (
  name: Preset,
  count = 3,
  variation: Variation = "varied",
) => {
  const preset = PRESETS.find((item) => {
    return item.name === name;
  })!;
  let date = Temporal.Now.plainDateISO().subtract({
    days: preset.daysSinceStart,
  });
  const rows = [{ date, period: 5 }];
  const history = HISTORIES[variation];
  for (let i = 0; i < count; i++) {
    const { length, period } = history[i % history.length];
    date = date.subtract({ days: length });
    rows.push({ date, period });
  }

  const res = await cycles.update(() => {
    return rows.map((row) => {
      return {
        start_date: localDateToTimestamp(row.date),
        period_length: row.period,
      };
    });
  });
  if (!res.ok) {
    console.error(`[dev] ${name} failed: ${res.error.message}`);
    return;
  }
  await store.update((config) => {
    return {
      ...config,
      host: {
        ...config.host,
        data: { ...config.host.data, initialized: true },
      },
    };
  });
  console.info(`[dev] ${name} is set`);
};

export const clearData = async () => {
  const res = await store.replace(null);
  if (!res.ok) {
    console.error(`[dev] clear failed: ${res.error.message}`);
  }
};

/** Sets the preset of the address or env: `name[:count[:variation]]` */
export const start = async () => {
  const value =
    new URLSearchParams(window.location.search).get("preset") ||
    import.meta.env.VITE_DEV_PRESET;
  if (!value) {
    return;
  }
  const [name, count = "3", variation = "varied", ...rest] = value.split(":");
  const preset = PRESETS.find((item) => {
    return item.name === name;
  });
  if (
    !preset ||
    !/^\d+$/.test(count) ||
    !(variation in HISTORIES) ||
    rest.length > 0
  ) {
    console.warn(`[dev] unknown preset: ${value}`);
    return;
  }
  await setPreset(preset.name, Number(count), variation as Variation);
};
