import { useAppData } from "@/lib/sdk/apps/hooks";
import { useAlert } from "@/lib/host/hooks";

/** The day the week begins on, as DayPicker counts it: 0 is Sunday */
export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * The week starts the user can choose, with their button labels, in the order
 * the buttons are shown. Any other stored value counts as not set
 */
export const WEEK_STARTS: { value: WeekStart; label: string }[] = [
  { value: 1, label: "Monday" },
  { value: 0, label: "Sunday" },
  { value: 6, label: "Saturday" },
];

export type Settings = { weekStartsOn: WeekStart };

// NOTE: The schema leaves the format of the app data to the app. It can be
// missing or wrong, so every setting gets a safe value
const toSettings = (data: Record<string, unknown>): Settings => {
  const stored = WEEK_STARTS.find((start) => {
    return start.value === data.week_starts_on;
  });
  return { weekStartsOn: stored?.value ?? 0 };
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
  const settings = toSettings(data);
  const updateSettings = (change: Partial<Settings>) => {
    void update((current) => {
      return { ...current, ...toStoredData(change) };
    }).then((res) => {
      if (!res.ok) {
        alert.show({
          type: "error",
          title: "Can't save the setting",
          message: res.error.message,
        });
      }
    });
  };
  return [settings, updateSettings];
};
