"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Refresh the server-rendered page at showtime, including tabs returning from sleep.
// For pages already waiting on the podcast, allow a minute for the cached feed to update.
export function ReleaseRefresh({ at, retry = false }: { at?: string; retry?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (!at) return;
    const start = Date.parse(at);
    const end = start + 60 * 60 * 1000;
    let timer: ReturnType<typeof setTimeout>;
    function schedule(refresh: boolean) {
      clearTimeout(timer);
      if (document.hidden) return;
      const delay = start + 500 - Date.now();
      if (delay <= 0) {
        if (refresh) router.refresh();
        // A slightly fast device clock can request the live page too early.
        // The server removes this component as soon as the premiere is live.
        if (Date.now() >= end) return;
      }
      timer = setTimeout(() => schedule(true), delay > 0 ? Math.min(delay, 2_147_483_647) : 60_000);
    }
    const onVisibilityChange = () => schedule(true);
    schedule(!retry);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [at, retry, router]);
  return null;
}
