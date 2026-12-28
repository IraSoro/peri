import { CircleQuestionMark, Settings2, Undo2 } from "lucide-react";
import { useState } from "react";

import { useTranslation } from "@/translations/i18n";
import { Button } from "@/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/ui/Dialog";
import { IconButton } from "@/ui/IconButton";
import { Typography } from "@/ui/Typography";
import { useHeightTransition } from "@/ui/useHeightTransition";
import { cn } from "@/utils/cn";

import { manifest } from "../manifest";
import { useSettings, WEEK_STARTS } from "../settings";

const HelpItem = ({ title, text }: { title: string; text: string }) => {
  return (
    <div className="flex flex-col gap-1">
      <Typography size={3} weight="bold">
        {title}
      </Typography>
      <Typography size={2} color="secondary">
        {text}
      </Typography>
    </div>
  );
};

const CalendarHelp = () => {
  const { t } = useTranslation();
  return (
    <Dialog>
      <DialogTrigger
        render={
          <IconButton
            size="md"
            color="secondary"
            aria-label={t("apps.calendar.help")}
          >
            <CircleQuestionMark />
          </IconButton>
        }
      />
      <DialogContent>
        <DialogHeader title={manifest.name} />
        <div className="flex flex-col gap-4 overflow-y-auto p-4 md:gap-6 md:p-6">
          <HelpItem
            title={t("apps.calendar.helpItems.day.title")}
            text={t("apps.calendar.helpItems.day.text")}
          />
          <HelpItem
            title={t("apps.calendar.helpItems.many.title")}
            text={t("apps.calendar.helpItems.many.text")}
          />
          <HelpItem
            title={t("apps.calendar.helpItems.changes.title")}
            text={t("apps.calendar.helpItems.changes.text")}
          />
          <HelpItem
            title={t("apps.calendar.helpItems.log.title")}
            text={t("apps.calendar.helpItems.log.text")}
          />
          <HelpItem
            title={t("apps.calendar.helpItems.colors.title")}
            text={t("apps.calendar.helpItems.colors.text")}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

const CalendarSettings = () => {
  const [settings, updateSettings] = useSettings();
  const { t } = useTranslation();
  return (
    <Dialog>
      <DialogTrigger
        render={
          <IconButton
            size="md"
            color="secondary"
            aria-label={t("apps.calendar.settings")}
          >
            <Settings2 />
          </IconButton>
        }
      />
      <DialogContent>
        <DialogHeader title={t("apps.calendar.settings")} />
        <div className="flex flex-col gap-3 p-4 md:gap-4 md:p-6">
          <Typography size={3} color="secondary">
            {t("apps.calendar.weekStartsOn")}
          </Typography>
          <div className="flex flex-wrap gap-2 md:gap-4">
            {WEEK_STARTS.map((start) => {
              return (
                <Button
                  key={start.value}
                  size="sm"
                  variant={
                    start.value === settings.weekStartsOn
                      ? "contained"
                      : "outlined"
                  }
                  aria-pressed={start.value === settings.weekStartsOn}
                  onClick={() => {
                    updateSettings({ weekStartsOn: start.value });
                  }}
                >
                  {t(start.label)}
                </Button>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

type CalendarFooterProps = {
  editing: boolean;
  canUndo: boolean;
  onUndo: () => void;
  onMarkToday: () => void;
  onToday: () => void;
  /** Today is a predicted period day that is not logged yet */
  canMarkToday: boolean;
  /** The month of today is the one on screen */
  todayShown: boolean;
};

export const CalendarFooter = ({
  editing,
  canUndo,
  onUndo,
  onMarkToday,
  onToday,
  canMarkToday,
  todayShown,
}: CalendarFooterProps) => {
  const { t } = useTranslation();
  const showUndo = editing && canUndo;
  const showButtons = canMarkToday || !todayShown;
  const { ref } = useHeightTransition(showButtons, { collapsedHeight: 0 });
  // NOTE: The buttons stay as they were while the row collapses, so they do
  // not vanish before the row has shrunk
  const [shownChips, setShownChips] = useState({ canMarkToday, todayShown });
  if (
    showButtons &&
    (shownChips.canMarkToday !== canMarkToday ||
      shownChips.todayShown !== todayShown)
  ) {
    setShownChips({ canMarkToday, todayShown });
  }
  return (
    <div className="flex flex-col p-2 md:p-3">
      <div
        ref={ref}
        inert={!showButtons}
        className={cn(
          "overflow-hidden transition-opacity duration-200",
          showButtons ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="flex flex-wrap gap-2 pb-3 md:gap-4 md:pb-4">
          {shownChips.canMarkToday ? (
            <Button
              size="sm"
              variant="outlined"
              color="menstrual"
              onClick={onMarkToday}
            >
              {t("apps.calendar.logPeriodStart")}
            </Button>
          ) : null}
          {shownChips.todayShown ? null : (
            <Button size="sm" variant="outlined" onClick={onToday}>
              {t("apps.calendar.today")}
            </Button>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 md:gap-4">
        <div className="ms-auto flex gap-2 md:gap-4">
          {showUndo ? (
            <IconButton
              size="md"
              color="secondary"
              aria-label={t("apps.calendar.undo")}
              onClick={onUndo}
            >
              <Undo2 />
            </IconButton>
          ) : null}
          <CalendarHelp />
          <CalendarSettings />
        </div>
      </div>
    </div>
  );
};
