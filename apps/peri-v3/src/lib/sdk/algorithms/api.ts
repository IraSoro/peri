import { Temporal } from "temporal-polyfill";
import { instantToTimestamp } from "@/lib/utils/dates";
import { service as core } from "@/services/core/service";
import type { Service as CoreService } from "@/services/core/service";
import type { CoreOperationResult } from "@/services/core/types";
import type {
  CommunityAlgorithm,
  CommunityAlgorithmManifest,
  InternalAlgorithm,
  InternalAlgorithmManifest,
} from "./types";

interface Options {
  /** Lets an internal algorithm register again and replace its entry, for hot reload */
  replaceInternal?: boolean;
}

export function createAlgorithmApi(
  core: Pick<CoreService, "registerAlgorithm">,
  options: Options = {},
) {
  async function defineInternalAlgorithm(
    manifest: InternalAlgorithmManifest,
    algorithm: InternalAlgorithm,
  ): Promise<CoreOperationResult> {
    const start = performance.now();
    const res = await core.registerAlgorithm(
      { ...manifest, source: "internal", permissions: [] },
      algorithm,
      { replace: options.replaceInternal },
    );
    if (res.ok) {
      console.info(
        `[algorithm] ${manifest.id} registered in ${(performance.now() - start).toFixed(1)}ms`,
      );
    } else {
      console.warn(
        `[algorithm] ${manifest.id} not registered (${(performance.now() - start).toFixed(1)}ms): ${res.error.message}`,
      );
    }

    return res;
  }

  async function defineAlgorithm(
    manifest: CommunityAlgorithmManifest,
    algorithm: CommunityAlgorithm,
  ): Promise<CoreOperationResult> {
    const start = performance.now();
    const res = await core.registerAlgorithm(
      {
        ...manifest,
        source: "community",
        installed_at: instantToTimestamp(Temporal.Now.instant()),
      },
      {
        run(input) {
          const allowed = manifest.permissions.includes("cycles:read");
          return algorithm.run(allowed ? { cycles: input.cycles } : {});
        },
      },
    );
    if (res.ok) {
      console.info(
        `[community algorithm] ${manifest.id} registered in ${(performance.now() - start).toFixed(1)}ms`,
      );
    } else {
      console.warn(
        `[community algorithm] ${manifest.id} not registered (${(performance.now() - start).toFixed(1)}ms): ${res.error.message}`,
      );
    }

    return res;
  }

  return { defineInternalAlgorithm, defineAlgorithm };
}

const api = createAlgorithmApi(core, { replaceInternal: import.meta.env.DEV });

/** Registers code that ships with the app, it gets the whole input */
export const defineInternalAlgorithm = api.defineInternalAlgorithm;

/** Registers community code, it sees only the input its permissions allow */
export const defineAlgorithm = api.defineAlgorithm;
