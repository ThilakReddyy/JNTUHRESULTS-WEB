"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchAvailability } from "@/lib/assistant-chat";

// While the assistant is off, check again this often (and when the tab is shown
// again), so the chat comes back by itself once it's switched on.
const RECHECK_MS = 60_000;

/**
 * Whether JNTUH Assistant is taking questions: true, false, or null while
 * unknown. `markUnavailable` is for a question the server refused with 503.
 */
export function useAssistantAvailability() {
  const [available, setAvailable] = useState<boolean | null>(null);

  const check = useCallback(async () => {
    const result = await fetchAvailability();
    if (result !== null) setAvailable(result);
  }, []);

  useEffect(() => {
    check();
  }, [check]);

  useEffect(() => {
    if (available !== false) return;
    const timer = window.setInterval(check, RECHECK_MS);
    const onShow = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, [available, check]);

  const markUnavailable = useCallback(() => setAvailable(false), []);
  return { available, markUnavailable };
}
