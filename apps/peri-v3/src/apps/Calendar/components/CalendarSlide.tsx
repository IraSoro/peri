import { DayPicker, type DayPickerLocale } from "react-day-picker";

import type { useCalendarModifiers } from "../hooks/useCalendarModifiers";
import type { WeekStart } from "../settings";

import { calendarClassNames } from "./calendarClassNames";
import { DayButton, DayHoldContext } from "./DayButton";

type CalendarSlideProps = {
  month: Date;
  locale: DayPickerLocale;
  modifiers: ReturnType<typeof useCalendarModifiers>;
  weekStartsOn: WeekStart;
  onDayClick: (date: Date) => void;
  onDayHold: (date: Date) => void;
};

export const CalendarSlide = ({
  month,
  locale,
  modifiers,
  weekStartsOn,
  onDayClick,
  onDayHold,
}: CalendarSlideProps) => {
  return (
    <DayHoldContext.Provider value={{ onHold: onDayHold }}>
      <DayPicker
        // NOTE: A mode makes DayPicker render DayButton, without it the cells are plain
        // text. Nothing is selected, the days are marked by modifiers
        mode="single"
        onDayClick={onDayClick}
        locale={locale}
        weekStartsOn={weekStartsOn}
        showOutsideDays
        fixedWeeks
        disableNavigation
        hideWeekdays
        month={month}
        className="flex h-full flex-col"
        classNames={calendarClassNames}
        components={{ DayButton, Nav: () => <></>, MonthCaption: () => <></> }}
        modifiers={modifiers}
      />
    </DayHoldContext.Provider>
  );
};
