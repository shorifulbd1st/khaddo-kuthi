import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and during hydration, when saved browser data is not known yet. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
