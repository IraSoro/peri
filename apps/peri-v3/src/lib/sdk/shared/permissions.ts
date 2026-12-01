export const PERMISSIONS = ["cycles:read", "predictions:read"] as const;

export type KnownPermission = (typeof PERMISSIONS)[number];
