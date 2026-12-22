"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type User = { name: string; email: string };
type Session =
  | { status: "checking" }
  | { status: "signed-in"; user: User }
  | { status: "signed-out" }
  // The assistant server can't be reached, so sign-in is disabled.
  | { status: "offline" };

const OFFLINE_RETRY_MS = 30_000;

const apiUrl = process.env.NEXT_PUBLIC_ASSISTANT_URL?.replace(/\/+$/, "");
const enabled = apiUrl && process.env.NEXT_PUBLIC_ASSISTANT_GOOGLE_AUTH_URL;

const SessionContext = createContext<{
  session: Session;
  signOut: () => Promise<void>;
  // Check the sign-in again, e.g. after the API says it expired.
  refresh: () => Promise<void>;
} | null>(null);

export function AssistantSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>({
    status: enabled ? "checking" : "signed-out",
  });
  const pending = useRef<AbortController | null>(null);

  const checkSession = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const response = await fetch(`${apiUrl}/auth/me`, {
        credentials: "include",
        cache: "no-store",
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (response.ok) {
        const user: User = await response.json();
        if (!controller.signal.aborted) setSession({ status: "signed-in", user });
      } else if (response.status >= 500) {
        setSession({ status: "offline" });
      } else {
        setSession({ status: "signed-out" });
      }
    } catch {
      // A network error: the server is down or unreachable.
      if (!controller.signal.aborted) setSession({ status: "offline" });
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    checkSession();
    window.addEventListener("focus", checkSession);
    return () => {
      window.removeEventListener("focus", checkSession);
      pending.current?.abort();
    };
  }, [checkSession]);

  // Keep checking while offline, so sign-in turns back on by itself.
  useEffect(() => {
    if (session.status !== "offline") return;
    const timer = window.setInterval(checkSession, OFFLINE_RETRY_MS);
    return () => window.clearInterval(timer);
  }, [session.status, checkSession]);

  async function signOut() {
    try {
      await fetch(`${apiUrl}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      pending.current?.abort();
      setSession({ status: "signed-out" });
    }
  }

  return (
    <SessionContext.Provider value={{ session, signOut, refresh: checkSession }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useAssistantSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error("Missing AssistantSessionProvider");
  return context;
}
