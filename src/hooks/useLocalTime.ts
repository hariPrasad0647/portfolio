import { useEffect, useState } from "react";

/** Live clock for Hyderabad. Returns null until mounted to avoid hydration mismatch. */
export function useLocalTime(timeZone = "Asia/Kolkata") {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone,
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
