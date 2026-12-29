import { useAlert, useSettings as useHostSettings } from "@/host/hooks";
import { useAppData } from "@/sdk/apps/hooks";
import { LANGUAGES, useTranslation } from "@/translations/i18n";

/** The day the week begins on, as DayPicker counts it: 0 is Sunday */
export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * The week starts the user can choose, with their button labels, in the order
 * the buttons are shown. Any other stored value counts as not set
 */
export const WEEK_STARTS = [
  { value: 1, label: "apps.calendar.monday" },
  { value: 0, label: "apps.calendar.sunday" },
  { value: 6, label: "apps.calendar.saturday" },
] as const satisfies { value: WeekStart; label: string }[];

export type Settings = { weekStartsOn: WeekStart };

// NOTE: The schema leaves the format of the app data to the app. It can be
// missing or wrong, so every setting gets a safe value
const toSettings = (
  data: Record<string, unknown>,
  firstDay: WeekStart,
): Settings => {
  const stored = WEEK_STARTS.find((start) => {
    return start.value === data.week_starts_on;
  });
  return { weekStartsOn: stored?.value ?? firstDay };
};

// Only the changed settings are written, the rest of the data stays
const toStoredData = ({ weekStartsOn }: Partial<Settings>) => {
  return weekStartsOn === undefined ? {} : { week_starts_on: weekStartsOn };
};

export const useSettings = (): [
  Settings,
  (change: Partial<Settings>) => void,
] => {
  const [data, update] = useAppData();
  const alert = useAlert();
  const { t } = useTranslation();
  const [{ language }] = useHostSettings();
  // Until the user chooses, the week starts as usual for the language
  const settings = toSettings(
    data,
    LANGUAGES[language].dateLocale.options?.weekStartsOn ?? 0,
  );
  const updateSettings = (change: Partial<Settings>) => {
    void update((current) => {
      return { ...current, ...toStoredData(change) };
    }).then((res) => {
      if (!res.ok) {
        alert.show({
          type: "error",
          title: t("apps.calendar.cantSaveSetting"),
          message: res.error.message,
        });
      }
    });
  };
  return [settings, updateSettings];
};
