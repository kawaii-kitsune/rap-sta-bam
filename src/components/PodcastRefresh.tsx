"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Keep an open premiere tab up to date if Spotify posts the MP3 a little late.
export function PodcastRefresh({ availableAt }: { availableAt: string }) {
  const router = useRouter();
  useEffect(() => {
    const start = Date.parse(availableAt);
    const end = start + 60 * 60 * 1000;
    let timer: ReturnType<typeof setTimeout>;
    function schedule() {
      clearTimeout(timer);
      if (document.hidden || Date.now() >= end) return;
      const delay = start - Date.now();
      timer = setTimeout(() => {
        if (Date.now() >= start && !document.hidden) router.refresh();
        schedule();
      }, delay > 0 ? Math.min(delay, 2_147_483_647) : 60_000);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [availableAt, router]);
  return null;
}
