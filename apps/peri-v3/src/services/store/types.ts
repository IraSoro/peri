import type { AlgorithmManifest } from "@repo/config-schema/config-v2.schema";

type StoreErrorCode = "invalid_config" | "invalid_migration";

export type StoreOperationResult =
  | { ok: true }
  | { ok: false; error: { code: StoreErrorCode; message: string } };

export type MigrateErrorCode = "invalid_migration";

export type MigrateOperationResult =
  | { ok: true; data: unknown }
  | { ok: false; error: { code: MigrateErrorCode; message: string } };

export type MigrateOperation = (data: unknown) => MigrateOperationResult;

export type StoreListener = () => void;

export interface StoreBackend {
  read(): Promise<unknown>;
  write(data: unknown): Promise<void>;
}

export type PredictionType = AlgorithmManifest["type"];

export interface PageConfig {
  apps: string[];
}

export interface CoreData {
  active_algorithms?: Partial<Record<PredictionType, string>>;
  pages?: PageConfig[];
  initialized?: boolean;
}
