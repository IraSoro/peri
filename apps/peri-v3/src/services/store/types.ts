import type { AlgorithmManifest } from "@repo/config-schema/config-v2.schema";

type StoreErrorCode = "invalid_config" | "invalid_data" | "invalid_migration";

export type StoreOperationResult =
  | { ok: true }
  | {
      ok: false;
      error: { code: StoreErrorCode; message: string };
      data?: string | null;
    };

export type MigrateErrorCode = "invalid_migration";

export type MigrateOperationResult =
  | { ok: true; data: unknown }
  | { ok: false; error: { code: MigrateErrorCode; message: string } };

export type MigrateOperation = (data: unknown) => MigrateOperationResult;

export type StoreListener = () => void;

export interface StoreBackend {
  read(options?: { raw?: boolean }): Promise<unknown>;
  write(data: unknown): Promise<void>;
}

export type PredictionType = AlgorithmManifest["type"];
