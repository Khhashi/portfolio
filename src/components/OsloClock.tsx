"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("nb-NO", { timeZone: "Europe/Oslo", hour: "2-digit", minute: "2-digit" });

/** Klokka i Oslo nå. Vises først i nettleseren, så serverrenderingen og nettleseren ikke er uenige. */
export function OsloClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return time ? <b suppressHydrationWarning>{time}</b> : null;
}
