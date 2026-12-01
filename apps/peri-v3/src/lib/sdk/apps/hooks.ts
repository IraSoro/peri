import { useStoreSelector } from "@/lib/sdk/shared/useStoreSelector";
import { service as apps } from "@/services/apps/service";
import type { AppData } from "@/services/apps/types";
import { useAccess } from "../shared/useAccess";

/**
 * The data the calling app saved for itself and its update. An app sees only
 * its own data, no permission is needed
 */
export function useAppData(): [
  AppData,
  (change: (data: AppData) => AppData) => ReturnType<typeof apps.update>,
] {
  const { id } = useAccess();
  const data = useStoreSelector((config) => {
    return (
      config.apps.find((app) => {
        return app.manifest.id === id;
      })?.data ?? {}
    );
  });
  return [
    data,
    (change) => {
      return apps.update(id, change);
    },
  ];
}
