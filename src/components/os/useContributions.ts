"use client";
import { useEffect, useSyncExternalStore } from "react";
import type { Contributions } from "./contributions";

/** Loads /api/github once and shares it between the Contributions window and widget. */

type State = { status: "loading" } | { status: "ready"; data: Contributions } | { status: "error" };

let state: State = { status: "loading" };
let started = false;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

function load() {
  if (started) return;
  started = true;
  fetch("/api/github")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((data: Contributions) => set({ status: "ready", data }))
    .catch(() => {
      started = false; // let the next mount retry
      set({ status: "error" });
    });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const LOADING: State = { status: "loading" };

export function useContributions(): State {
  useEffect(load, []);
  return useSyncExternalStore(subscribe, () => state, () => LOADING);
}
