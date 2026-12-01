import { useContext } from "react";
import type { KnownPermission } from "./permissions";
import { OutsideAppError, PermissionError } from "../apps/errors";
import { AppContext } from "./AppContext";
import type { AppContextValue } from "./AppContext";

/** The app that calls a hook, throws when it lacks the permission */
export function useAccess(permission?: KnownPermission): AppContextValue {
  const access = useContext(AppContext);
  if (access === null) {
    throw new OutsideAppError();
  }
  if (
    permission &&
    access.source === "community" &&
    !access.permissions.includes(permission)
  ) {
    throw new PermissionError(permission);
  }
  return access;
}
