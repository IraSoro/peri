import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Alert, type AlertType } from "@/ui/Alert";

import { OutsideProviderError } from "./errors";

/** How long an alert stays if it is not closed */
const ALERT_MS = 5000;
// The length of the fade-out, the alert stays on screen for it
const EXIT_MS = 500;

export type AlertInput = {
  type: AlertType;
  title: string;
  message: string;
};

type AlertEntry = AlertInput & { id: number; leaving?: boolean };

type AlertsContextProps = {
  /** Newest first */
  alerts: AlertEntry[];
  showAlert: (alert: AlertInput) => number;
  dismissAlert: (id: number) => void;
};

const AlertsContext = createContext<AlertsContextProps | null>(null);

export function useAlertsContext() {
  const context = useContext(AlertsContext);

  if (!context) {
    throw new OutsideProviderError("useAlertsContext", "AlertProvider");
  }

  return context;
}

export const AlertProvider = ({ children }: { children: React.ReactNode }) => {
  const [alerts, setAlerts] = useState<AlertEntry[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismissAlert = useCallback((id: number) => {
    clearTimeout(timers.current.get(id));
    setAlerts((current) => {
      return current.map((alert) => {
        return alert.id === id ? { ...alert, leaving: true } : alert;
      });
    });
    timers.current.set(
      id,
      setTimeout(() => {
        timers.current.delete(id);
        setAlerts((current) => {
          return current.filter((alert) => {
            return alert.id !== id;
          });
        });
      }, EXIT_MS),
    );
  }, []);

  const showAlert = useCallback(
    (alert: AlertInput) => {
      const id = nextId.current++;
      setAlerts((current) => {
        return [{ ...alert, id }, ...current];
      });
      timers.current.set(
        id,
        setTimeout(() => {
          dismissAlert(id);
        }, ALERT_MS),
      );
      return id;
    },
    [dismissAlert],
  );

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => {
        clearTimeout(timer);
      });
    };
  }, []);

  const value = useMemo(
    () => ({ alerts, showAlert, dismissAlert }),
    [alerts, showAlert, dismissAlert],
  );

  return <AlertsContext value={value}>{children}</AlertsContext>;
};

export const AlertStack = () => {
  const { alerts, dismissAlert } = useAlertsContext();

  if (alerts.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-10 z-30 flex flex-col-reverse gap-2 px-3 md:bottom-14">
      {alerts.map((alert) => {
        return (
          <div
            key={alert.id}
            className={
              alert.leaving
                ? "animate-out fade-out fill-mode-forwards duration-500"
                : "animate-in fade-in slide-in-from-bottom-2 pointer-events-auto duration-250"
            }
          >
            <Alert
              type={alert.type}
              title={alert.title}
              message={alert.message}
              onClose={() => {
                dismissAlert(alert.id);
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
