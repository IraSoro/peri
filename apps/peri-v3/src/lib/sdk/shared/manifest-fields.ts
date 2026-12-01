/** The host sets `source`, `installed_at` and `verified`, a community author does not write them */
export type HostFields = "source" | "installed_at" | "verified";

/** The fields our own code writes, the schema allows no permissions or community-only fields there */
export type InternalFields = "manifest_version" | "id" | "name" | "version";
