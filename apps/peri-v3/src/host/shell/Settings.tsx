import {
  Check,
  CloudDownload,
  CloudUpload,
  Database,
  FlaskConical,
  Globe,
  Menu,
  Star,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { type Dev, useDev } from "@/host/dev/hooks";
import { useExportData, useImportData, useSettings } from "@/host/hooks";
import {
  type LanguageCode,
  LANGUAGES,
  useTranslation,
} from "@/translations/i18n";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionRow,
  AccordionTrigger,
} from "@/ui/Accordion";
import { Button } from "@/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/ui/Dialog";
import { IconButton } from "@/ui/IconButton";
import { GithubIcon } from "@/ui/icons/BrandIcons";
import { Logo } from "@/ui/Logo";
import { Typography } from "@/ui/Typography";

const LanguageName = ({ code }: { code: LanguageCode }) => {
  const { label, aiGenerated } = LANGUAGES[code];
  return (
    <span className="flex items-center gap-2">
      {label}
      {aiGenerated && (
        <span className="text-base-secondary border-base-disabled rounded border px-1 text-[0.625rem]">
          AI
        </span>
      )}
    </span>
  );
};

const LanguageSettings = ({ onChoose }: { onChoose: () => void }) => {
  const [settings, set] = useSettings();
  const { t } = useTranslation();

  return (
    <AccordionItem value="language">
      <AccordionTrigger>
        <Globe className="size-5" />
        <span className="me-auto">{t("settings.language")}</span>
        <LanguageName code={settings.language} />
      </AccordionTrigger>
      <AccordionContent>
        {(Object.keys(LANGUAGES) as LanguageCode[]).map((code) => {
          const chosen = code === settings.language;
          return (
            <AccordionRow
              key={code}
              className="justify-between"
              aria-pressed={chosen}
              onClick={() => {
                set({ language: code });
                onChoose();
              }}
            >
              <LanguageName code={code} />
              {chosen && <Check className="size-4" />}
            </AccordionRow>
          );
        })}
      </AccordionContent>
    </AccordionItem>
  );
};

const DataSettings = () => {
  const exportData = useExportData("peri.json");
  const { input, chooseFile } = useImportData();
  const { t } = useTranslation();

  return (
    <AccordionItem value="data">
      <AccordionTrigger>
        <Database className="size-5" />
        <span className="me-auto">{t("settings.data")}</span>
      </AccordionTrigger>
      <AccordionContent>
        <AccordionRow onClick={exportData}>
          <CloudDownload className="size-5" />
          {t("settings.export")}
        </AccordionRow>
        <AccordionRow onClick={chooseFile}>
          <CloudUpload className="size-5" />
          {t("settings.import")}
        </AccordionRow>
        {input}
      </AccordionContent>
    </AccordionItem>
  );
};

/** The debug tools, shown in development only */
const DevSettings = ({ dev, onChoose }: { dev: Dev; onChoose: () => void }) => {
  return (
    <>
      <Typography size={1} color="secondary" className="mt-4">
        Developer
      </Typography>
      <AccordionItem value="test-data">
        <AccordionTrigger>
          <FlaskConical className="size-5" />
          <span className="me-auto">Test data</span>
        </AccordionTrigger>
        <AccordionContent>
          {dev.presets.map((preset) => {
            return (
              <AccordionRow
                key={preset.name}
                onClick={() => {
                  void dev.setPreset(preset.name);
                  onChoose();
                }}
              >
                {preset.label}
              </AccordionRow>
            );
          })}
        </AccordionContent>
      </AccordionItem>
      <AccordionRow
        onClick={() => {
          void dev.clearData();
        }}
      >
        <Trash2 className="size-5" />
        Clear data
      </AccordionRow>
    </>
  );
};

/** The groups of settings, one is open at a time */
const SettingsGroups = () => {
  const [open, setOpen] = useState<string[]>([]);
  const dev = useDev();
  const close = () => {
    setOpen([]);
  };

  return (
    <Accordion variant="plain" value={open} onValueChange={setOpen}>
      <LanguageSettings onChoose={close} />
      <DataSettings />
      {dev.enabled && <DevSettings dev={dev} onChoose={close} />}
    </Accordion>
  );
};

const About = () => {
  const app = import.meta.env.VITE_APP_NAME;
  const version = import.meta.env.VITE_APP_VERSION;
  const { t } = useTranslation();
  const githubUrl = "https://github.com/IraSoro/peri";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outlined"
          nativeButton={false}
          render={
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" />
          }
        >
          <GithubIcon className="size-4 fill-current" />
          {t("settings.starUs")}
          <Star className="size-4" />
        </Button>
        <Button
          size="sm"
          variant="outlined"
          nativeButton={false}
          render={
            <a
              href={`${githubUrl}/releases/tag/v${version}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          {t("settings.whatsNew")}
        </Button>
      </div>
      <div className="flex items-center">
        <Logo variant="icon" size={0} />
        <Typography size={2} color="secondary">
          {`${app} v${version}`}
        </Typography>
      </div>
    </div>
  );
};

export const Settings = () => {
  const { t } = useTranslation();

  return (
    <Dialog>
      <DialogTrigger
        render={
          <IconButton size="sm" aria-label={t("settings.title")}>
            <Menu />
          </IconButton>
        }
      />
      <DialogContent>
        <DialogHeader title={t("settings.title")} />
        <div className="flex flex-col gap-8 overflow-y-auto p-4 md:p-6">
          <SettingsGroups />
          <About />
        </div>
      </DialogContent>
    </Dialog>
  );
};
