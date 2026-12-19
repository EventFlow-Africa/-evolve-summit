"use client";
import { useSyncExternalStore } from "react";

let ready = false;
const listeners = new Set<() => void>();

export function setReady(v: boolean) {
  ready = v;
  listeners.forEach((l) => l());
}
export function useReady() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => ready,
    () => false
  );
}
