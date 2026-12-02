import type { AlgorithmManifest } from "@repo/config-schema/config-v2.schema";

import type {
  AlgorithmEntry,
  AlgorithmInput,
  AlgorithmOutput,
} from "@/services/algorithms/types";

import type { HostFields, InternalFields } from "../shared/manifest-fields";

export type CommunityAlgorithmManifest = Omit<AlgorithmManifest, HostFields>;

export type InternalAlgorithmManifest = Pick<
  AlgorithmManifest,
  InternalFields | "type"
>;

export type { AlgorithmInput, AlgorithmOutput };

export type CommunityAlgorithmInput = Partial<AlgorithmInput>;

export interface CommunityAlgorithm {
  run(
    input: CommunityAlgorithmInput,
  ): AlgorithmOutput | Promise<AlgorithmOutput>;
}

export type InternalAlgorithm = AlgorithmEntry;
