import { format } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { DayPicker, type DayPickerLocale } from "react-day-picker";

import { IconButton } from "@/ui/IconButton";
import { cn } from "@/utils/cn";

import type { WeekStart } from "../settings";

import { calendarClassNames } from "./calendarClassNames";

// The caption of DayPicker only keeps the room of the title, the title itself is
// drawn by MonthTitle
const EmptyCaption = () => {
  return <div className="h-10" />;
};

const TITLE_SLIDE_MS = 200;

// NOTE: Written out in full, so Tailwind finds the classes
const enterClasses = {
  fromEnd: "animate-in fade-in slide-in-from-right-6 duration-200 ease-out",
  fromStart: "animate-in fade-in slide-in-from-left-6 duration-200 ease-out",
};
const leaveClasses = {
  toStart:
    "animate-out fade-out slide-out-to-left-6 fill-mode-forwards duration-200 ease-out",
  toEnd:
    "animate-out fade-out slide-out-to-right-6 fill-mode-forwards duration-200 ease-out",
};

type MonthTitleProps = {
  month: Date;
  dir: "ltr" | "rtl";
  locale: DayPickerLocale;
};

/** The title of the month. A new month slides in while the old one slides out */
const MonthTitle = ({ month, dir, locale }: MonthTitleProps) => {
  const [current, setCurrent] = useState(month);
  const [leaving, setLeaving] = useState<Date | null>(null);
  const [forward, setForward] = useState(true);
  const [animated, setAnimated] = useState(false);

  if (month.getTime() !== current.getTime()) {
    setForward(month.getTime() > current.getTime());
    setLeaving(current);
    setCurrent(month);
    setAnimated(true);
  }

  // NOTE: A timer, not `animationend`, so the old title cannot stay when the
  // animation does not run
  useEffect(() => {
    if (!leaving) {
      return;
    }
    const timer = setTimeout(() => {
      setLeaving(null);
    }, TITLE_SLIDE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [leaving]);

  // The next month comes from the end of the line, which is the left in RTL
  const fromEnd = forward === (dir === "ltr");
  const titleClasses = cn(
    calendarClassNames.month_caption,
    "pointer-events-none absolute inset-x-0 top-0",
  );

  return (
    <>
      {leaving ? (
        <div
          aria-hidden
          key={`leaving-${leaving.getTime()}`}
          className={cn(
            titleClasses,
            fromEnd ? leaveClasses.toStart : leaveClasses.toEnd,
          )}
        >
          {format(leaving, "LLLL y", { locale })}
        </div>
      ) : null}
      <div
        key={current.getTime()}
        className={cn(
          titleClasses,
          animated && (fromEnd ? enterClasses.fromEnd : enterClasses.fromStart),
        )}
      >
        {format(current, "LLLL y", { locale })}
      </div>
    </>
  );
};

type CalendarHeaderProps = {
  dir: "ltr" | "rtl";
  month: Date;
  locale: DayPickerLocale;
  weekStartsOn: WeekStart;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  onScrollPrev: () => void;
  onScrollNext: () => void;
};

export const CalendarHeader = ({
  dir,
  month,
  locale,
  weekStartsOn,
  canScrollPrev,
  canScrollNext,
  onScrollPrev,
  onScrollNext,
}: CalendarHeaderProps) => {
  return (
    <div className="relative">
      <MonthTitle month={month} dir={dir} locale={locale} />
      <DayPicker
        dir={dir}
        month={month}
        locale={locale}
        weekStartsOn={weekStartsOn}
        disableNavigation
        classNames={calendarClassNames}
        components={{
          Weeks: () => <></>,
          MonthCaption: EmptyCaption,
          Nav: () => (
            <div className={calendarClassNames.nav}>
              <IconButton disabled={!canScrollPrev} onClick={onScrollPrev}>
                {dir === "rtl" ? <ChevronRight /> : <ChevronLeft />}
              </IconButton>
              <IconButton disabled={!canScrollNext} onClick={onScrollNext}>
                {dir === "rtl" ? <ChevronLeft /> : <ChevronRight />}
              </IconButton>
            </div>
          ),
        }}
      />
    </div>
  );
};
