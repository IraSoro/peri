import { useMemo, useRef, useState } from "react";
import { Temporal } from "temporal-polyfill";

import { useAlert, useTimedLoader } from "@/host/hooks";
import { useCycles } from "@/sdk/cycles/hooks";
import type { Period } from "@/sdk/cycles/types";
import { useTranslation } from "@/translations/i18n";
import { toLocalDate } from "@/utils/dates";

import {
  dropFuturePeriods,
  isMarked,
  markDay,
  toggleDay,
  unmarkDay,
} from "../domain/periods";

type PaintMode = "add" | "remove";

/**
 * View mode shows the logged periods. The first change starts edit mode, which
 * works on a draft of them (`draft` is null in view mode) that `save` writes
 * back and `discard` drops. `canUndo` is also true when there is something to
 * save, a draft equal to the logged periods is dropped
 */
export const useCalendarEdit = () => {
  const [cycles, updateCycles] = useCycles();
  const alert = useAlert();
  const { t } = useTranslation();
  const [draft, setDraft] = useState<Period[] | null>(null);
  // The drafts before each change, the last one is what undo goes back to
  const [history, setHistory] = useState<Period[][]>([]);
  const [saving, setSaving] = useState(false);
  // The draft as it was when the stroke began, every move repaints from it
  const strokeBase = useRef<Period[]>([]);
  const showSaving = useTimedLoader();

  const periods = useMemo(() => {
    return cycles.map((cycle) => {
      return { start: cycle.start, length: cycle.periodLength };
    });
  }, [cycles]);

  const discard = () => {
    if (saving) {
      return;
    }
    setDraft(null);
    setHistory([]);
  };

  // The first change starts edit mode, so the draft begins as the logged periods
  // The days after today stay only while they follow a marked today
  const withoutFuture = (next: Period[]) => {
    return dropFuturePeriods(next, Temporal.Now.plainDateISO());
  };

  // Says why a day stays unmarked when marking it would be dropped
  const warnIfRefused = (current: Period[], day: Temporal.PlainDate) => {
    if (
      isMarked(current, day) ||
      isMarked(withoutFuture(markDay(current, day)), day)
    ) {
      return;
    }
    alert.show({
      type: "warning",
      title: t("apps.calendar.cantMark"),
      message: t("apps.calendar.futureDays"),
    });
  };

  // A change that does nothing is ignored, a draft that is back to the logged
  // periods leaves edit mode at once
  const change = (marked: Period[]) => {
    const next = withoutFuture(marked);
    const current = JSON.stringify(draft ?? periods);
    if (JSON.stringify(next) === current) {
      return;
    }
    if (JSON.stringify(next) === JSON.stringify(periods)) {
      setDraft(null);
      setHistory([]);
      return;
    }
    setHistory([...history, draft ?? periods]);
    setDraft(next);
  };

  // Taking back the first change leaves edit mode, nothing is changed anymore
  const undo = () => {
    const previous = history.at(-1);
    if (previous === undefined) {
      return;
    }
    setDraft(history.length === 1 ? null : previous);
    setHistory(history.slice(0, -1));
  };

  // A tap marks a single day or takes it off
  const tap = (date: Date) => {
    const current = draft ?? periods;
    const day = toLocalDate(date);
    warnIfRefused(current, day);
    change(toggleDay(current, day));
  };

  // A hold starts a stroke: the held day is marked, or taken out when it was
  // marked, and so is every day the finger moves over after it
  const beginPaint = (date: Date): PaintMode => {
    const current = draft ?? periods;
    const day = toLocalDate(date);
    const mode = isMarked(current, day) ? "remove" : "add";
    strokeBase.current = current;
    warnIfRefused(current, day);
    change(mode === "add" ? markDay(current, day) : unmarkDay(current, day));
    return mode;
  };

  // The days from where the stroke began to where the finger is now get the
  // mode, in either direction. Moving back toward the start gives the days
  // the finger left their old state again
  const paintTo = (
    from: Temporal.PlainDate,
    to: Temporal.PlainDate,
    mode: PaintMode,
  ) => {
    const step = Temporal.PlainDate.compare(to, from) >= 0 ? 1 : -1;
    const days = Math.abs(to.since(from, { largestUnit: "days" }).days);
    let next = strokeBase.current;
    for (let index = 0; index <= days; index++) {
      const day = from.add({ days: index * step });
      next = mode === "add" ? markDay(next, day) : unmarkDay(next, day);
    }
    setDraft((prev) => {
      return prev === null ? prev : withoutFuture(next);
    });
  };

  // Writes the periods to the cycles, true when it worked
  const persist = async (next: Period[]) => {
    setSaving(true);
    // NOTE: The update may keep the thread busy for a moment, so it starts
    // after the message is on the screen
    await showSaving(t("apps.calendar.saving"));
    const res = await updateCycles(() => {
      return next;
    });
    setSaving(false);
    if (!res.ok) {
      alert.show({
        type: "error",
        title: t("apps.calendar.cantSave"),
        message: res.error.message,
      });
    }
    return res.ok;
  };

  // Logs a period that starts today, without going through edit mode
  const markToday = async (length: number) => {
    let next = periods;
    const today = Temporal.Now.plainDateISO();
    for (let index = 0; index < length; index++) {
      next = markDay(next, today.add({ days: index }));
    }
    await persist(next);
  };

  const save = async () => {
    if (draft === null || saving) {
      return;
    }
    if (await persist(draft)) {
      setDraft(null);
      setHistory([]);
    }
  };

  return {
    periods: draft ?? periods,
    editing: draft !== null,
    discard,
    tap,
    beginPaint,
    markToday,
    paintTo,
    canUndo: history.length > 0,
    undo,
    save,
  };
};
