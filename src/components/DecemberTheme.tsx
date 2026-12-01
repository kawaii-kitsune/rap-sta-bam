"use client";

import { useEffect } from "react";

const decemberClass = "december-theme";

function isDecemberInAthens() {
  return new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    timeZone: "Europe/Athens"
  }).format(new Date()) === "12";
}

export function DecemberTheme() {
  useEffect(() => {
    const updateSeason = () => {
      document.documentElement.classList.toggle(decemberClass, isDecemberInAthens());
    };

    updateSeason();
    const interval = window.setInterval(updateSeason, 60_000);
    document.addEventListener("visibilitychange", updateSeason);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", updateSeason);
      document.documentElement.classList.remove(decemberClass);
    };
  }, []);

  return null;
}
