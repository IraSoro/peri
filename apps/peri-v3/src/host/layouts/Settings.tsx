import {
  Check,
  CloudDownload,
  CloudUpload,
  Database,
  Globe,
  Menu,
  Star,
} from "lucide-react";
import { useRef, useState } from "react";

import { useSettings } from "@/host/hooks";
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

const FILE_NAME = "peri.json";

/** Downloads the config as a file */
const exportData = () => {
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

type ImportResult = { ok: boolean; message: string };

/** Replaces the config with the file. A bad file changes nothing */
const importData = async (file: File): Promise<ImportResult> => {
  let data: unknown;
  try {
    data = JSON.parse(await file.text());
  } catch {
    return { ok: false, message: "The file is not valid JSON." };
  }
  const res = await store.replace(data);
  if (!res.ok) {
    return { ok: false, message: res.error.message };
  }
  return { ok: true, message: "The data is imported." };
};

const DataSettings = () => {
  const input = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<ImportResult>();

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
        {result && (
          <Typography size={1} color={result.ok ? "secondary" : "menstrual"}>
            {result.message}
          </Typography>
        )}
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
              void importData(file).then(setResult);
            }
          }}
        />
      </AccordionContent>
    </AccordionItem>
  );
};

/** The groups of settings, one is open at a time */
const SettingsGroups = () => {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <Accordion variant="plain" value={open} onValueChange={setOpen}>
      <LanguageSettings
        onChoose={() => {
          setOpen([]);
        }}
      />
      <DataSettings />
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
        <div className="flex flex-col gap-8 p-4 md:p-6">
          <SettingsGroups />
          <About />
        </div>
      </DialogContent>
    </Dialog>
  );
};
