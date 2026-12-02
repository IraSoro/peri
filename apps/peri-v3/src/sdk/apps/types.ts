import type { AppManifest } from "@repo/config-schema/config-v2.schema";

import type { AppEntry } from "@/services/apps/types";

import type { HostFields, InternalFields } from "../shared/manifest-fields";

export type CommunityAppManifest = Omit<AppManifest, HostFields>;

export type InternalAppManifest = Pick<AppManifest, InternalFields>;

export type CommunityApp = AppEntry;

export type InternalApp = AppEntry;
