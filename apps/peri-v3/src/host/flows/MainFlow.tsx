import { usePages } from "@/host/hooks";
import type { PageItem } from "@/host/shell/HostAppLayout";
import { PageSlot } from "@/host/slots/PageSlot";

/** The pages of the config, what a user sees after the first run */
export const useMainFlowPages = (): PageItem[] => {
  const configPages = usePages();
  return configPages.map((page, index) => {
    return {
      id: `page-${index}`,
      content: <PageSlot appIds={page.apps} />,
    };
  });
};
