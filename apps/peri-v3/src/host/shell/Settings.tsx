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
import { useRef, useState } from "react";

import { type Dev, useDev } from "@/host/dev/hooks";
import { useAlert, useSettings } from "@/host/hooks";
import { service as store } from "@/services/store/service";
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
const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "ru", label: "Русский" },
];

const LanguageSettings = ({ onChoose }: { onChoose: () => void }) => {
  const [settings, set] = useSettings();
  const current = LANGUAGES.find((language) => {
    return language.value === settings.language;
  });

  return (
    <AccordionItem value="language">
      <AccordionTrigger>
        <Globe className="size-5" />
        <span className="me-auto">Language</span>
        {current?.label}
      </AccordionTrigger>
      <AccordionContent>
        {LANGUAGES.map((language) => {
          const chosen = language === current;
          return (
            <AccordionRow
              key={language.value}
              className="justify-between"
              aria-pressed={chosen}
              onClick={() => {
                set({ language: language.value });
                onChoose();
              }}
            >
              {language.label}
              {chosen && <Check className="size-4" />}
            </AccordionRow>
          );
        })}
      </AccordionContent>
    </AccordionItem>
  );
};

/** Downloads the config as a file */
const exportData = () => {
  const FILE_NAME = "peri.json";

  const blob = new Blob([JSON.stringify(store.get(), null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = FILE_NAME;
  link.click();
  // Some browsers start the download after the click returns
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
};

/**
 * Replaces the config with the file. Returns why it cannot be imported, a bad
 * file changes nothing
 */
const importData = async (file: File): Promise<string | undefined> => {
  let data: unknown;
  try {
    data = JSON.parse(await file.text());
  } catch (err) {
    return `The file is not valid JSON. ${(err as Error).message}`;
  }
  const res = await store.replace(data);
  if (!res.ok) {
    console.error(`[settings] import failed: ${res.error.message}`);
    // The alert is small, the console has every problem
    const [first] = res.error.message.split("; ");
    return `The file is not a Peri backup. ${first}`;
  }
};

const DataSettings = () => {
  const input = useRef<HTMLInputElement>(null);
  const alert = useAlert();

  const importFile = async (file: File) => {
    const error = await importData(file);
    alert.show(
      error
        ? { type: "error", title: "Import failed", message: error }
        : {
            type: "success",
            title: "Import",
            message: "Your data is imported.",
          },
    );
  };

  return (
    <AccordionItem value="data">
      <AccordionTrigger>
        <Database className="size-5" />
        <span className="me-auto">Your data</span>
      </AccordionTrigger>
      <AccordionContent>
        <AccordionRow onClick={exportData}>
          <CloudDownload className="size-5" />
          Export
        </AccordionRow>
        <AccordionRow
          onClick={() => {
            input.current?.click();
          }}
        >
          <CloudUpload className="size-5" />
          Import
        </AccordionRow>
        <input
          ref={input}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            // Lets the same file be chosen again
            event.target.value = "";
            if (file) {
              void importFile(file);
            }
          }}
        />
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
          Star us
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
          {"What's new?"}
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
  return (
    <Dialog>
      <DialogTrigger
        render={
          <IconButton size="sm" aria-label="Settings">
            <Menu />
          </IconButton>
        }
      />
      <DialogContent>
        <DialogHeader title="Settings" />
        <div className="flex flex-col gap-8 overflow-y-auto p-4 md:p-6">
          <SettingsGroups />
          <About />
        </div>
      </DialogContent>
    </Dialog>
  );
};
