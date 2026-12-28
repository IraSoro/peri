import { useDirection } from "@base-ui/react/direction-provider";
import { Check, X } from "lucide-react";

import {
  useAppInitialized,
  useSettings as useHostSettings,
} from "@/host/hooks";
import { defineInternalApp } from "@/sdk/apps/api";
import { LANGUAGES, useTranslation } from "@/translations/i18n";
import { Button } from "@/ui/Button";
import { LazyMount } from "@/ui/LazyMount";
import { useHeightTransition } from "@/ui/useHeightTransition";
import { cn } from "@/utils/cn";
import { toLocalDate } from "@/utils/dates";

import { CalendarFooter } from "./components/CalendarFooter";
import { CalendarHeader } from "./components/CalendarHeader";
import { CalendarSlide } from "./components/CalendarSlide";
import { useCalendarEdit } from "./hooks/useCalendarEdit";
import { useCalendarModifiers } from "./hooks/useCalendarModifiers";
import { useMonthCarousel } from "./hooks/useMonthCarousel";
import { usePeriodStart } from "./hooks/usePeriodStart";
import { useStroke } from "./hooks/useStroke";
import { manifest } from "./manifest";
import { useSettings } from "./settings";

export const CalendarApp = () => {
  const direction = useDirection();
  const [settings] = useSettings();
  const { t } = useTranslation();
  const [{ language }] = useHostSettings();
  const { dateLocale } = LANGUAGES[language];
  const editor = useCalendarEdit();
  const modifiers = useCalendarModifiers(editor.periods, editor.editing);
  const carousel = useMonthCarousel(direction === "rtl" ? "rtl" : "ltr");
  const periodStart = usePeriodStart(editor.periods, editor.editing);
  const startStroke = useStroke();
  const [initialized] = useAppInitialized();
  // NOTE: The setup page centers the calendar, so on the first run the room of
  // Save and Discard is kept, or the page would move when they show up
  const { ref: actionsRef } = useHeightTransition(
    editor.canUndo || !initialized,
    { collapsedHeight: 0 },
  );

  const onDayHold = (date: Date) => {
    const mode = editor.beginPaint(date);
    const anchor = toLocalDate(date);
    // NOTE: A fast finger skips days and a finger may go back, so the whole
    // range from where the stroke began is painted again
    startStroke(anchor, (day) => {
      editor.paintTo(anchor, day, mode);
    });
  };

  return (
    <div className="flex flex-col">
      <div className="border-base-ternary relative flex aspect-square flex-col rounded-xl border p-2 md:rounded-2xl md:p-4">
        <CalendarHeader
          dir={direction}
          month={carousel.months[carousel.activeIndex]}
          locale={dateLocale}
          weekStartsOn={settings.weekStartsOn}
          canScrollPrev={carousel.canScrollPrev}
          canScrollNext={carousel.canScrollNext}
          onScrollPrev={carousel.scrollPrev}
          onScrollNext={carousel.scrollNext}
        />
        <div
          ref={carousel.emblaRef}
          className="min-h-0 flex-1 touch-pan-y overflow-hidden"
        >
          <div className="flex h-full">
            {carousel.months.map((month, index) => {
              const distance = Math.abs(index - carousel.activeIndex);
              return (
                <div
                  key={month.toISOString()}
                  className="h-full min-w-0 shrink-0 grow-0 basis-full"
                >
                  {distance <= 1 ? (
                    <LazyMount isActive={distance === 0}>
                      <CalendarSlide
                        month={month}
                        locale={dateLocale}
                        modifiers={modifiers}
                        weekStartsOn={settings.weekStartsOn}
                        onDayClick={editor.tap}
                        onDayHold={onDayHold}
                      />
                    </LazyMount>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
        <CalendarFooter
          editing={editor.editing}
          canUndo={editor.canUndo}
          onUndo={editor.undo}
          onMarkToday={() => {
            void editor.markToday(periodStart.predictedLength);
          }}
          onToday={carousel.goToToday}
          canMarkToday={periodStart.canMarkToday}
          todayShown={carousel.todayShown}
        />
      </div>
      <div
        ref={actionsRef}
        inert={!editor.canUndo}
        className={cn(
          "overflow-hidden transition-opacity duration-200",
          editor.canUndo ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="flex justify-end gap-2 ps-3 pe-3 pt-2 md:ps-5 md:pe-5 md:pt-4">
          <Button size="sm" onClick={editor.discard}>
            <X className="size-4 md:size-5" />
            {t("apps.calendar.discard")}
          </Button>
          <Button
            size="sm"
            variant="contained"
            onClick={() => {
              void editor.save();
            }}
          >
            <Check className="size-4 md:size-5" />
            {t("apps.calendar.save")}
          </Button>
        </div>
      </div>
    </div>
  );
};

void defineInternalApp(manifest, {
  component: CalendarApp,
});
