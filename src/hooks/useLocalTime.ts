import { useEffect, useState } from "react";

/** Current time in a time zone ("13:43"), refreshed every 20 seconds, and whether it's working hours. */
export function useLocalTime(timeZone: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 20_000);
    return () => window.clearInterval(id);
  }, []);
  const date = new Date(now);
  const time = date.toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
  const hour = Number(date.toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", hour12: false }));
  return { time, onShift: hour >= 9 && hour < 19 };
}
