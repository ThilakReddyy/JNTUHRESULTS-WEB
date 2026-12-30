"use client";

import { type ReactNode, useEffect, useState } from "react";
import AssistantChat from "@/components/assistant/assistant-chat";
import GateCard from "@/components/assistant/gate-card";
import UnavailableNotice from "@/components/assistant/unavailable-notice";
import { useAssistantAvailability } from "@/customhooks/assistant-availability";
import { useAssistantSession } from "@/customhooks/assistant-session";

// The assistant API sends students back with ?signin=... when sign-in fails.
const SIGN_IN_PROBLEMS: Record<string, string> = {
  failed: "Google sign-in didn't complete. Please try again.",
  blocked: "This account can't use JNTUH Assistant.",
  unavailable: "Sign-in isn't available right now. Please try again later.",
};

export default function AssistantSession({
  children,
}: {
  children: ReactNode;
}) {
  const { session } = useAssistantSession();
  const { available, markUnavailable } = useAssistantAvailability();
  const [problem, setProblem] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const signin = params.get("signin");
    if (signin) {
      setProblem(SIGN_IN_PROBLEMS[signin] ?? SIGN_IN_PROBLEMS.failed);
      // Remove ?signin=... so a refresh doesn't show the message again.
      params.delete("signin");
      const query = params.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (query ? `?${query}` : ""),
      );
    }
  }, []);

  if (session.status === "checking") {
    return (
      <GateCard>
        <p
          role="status"
          className="py-16 text-center font-mono text-xs uppercase tracking-[0.075em] text-muted-foreground motion-safe:animate-pulse"
        >
          Checking sign-in…
        </p>
      </GateCard>
    );
  }

  if (session.status === "signed-in") {
    return (
      <AssistantChat
        user={session.user}
        available={available !== false}
        onUnavailable={markUnavailable}
      />
    );
  }

  return (
    <GateCard>
      {available === false && <UnavailableNotice />}
      {problem && (
        <p
          role="alert"
          className="border border-red-700/40 bg-red-50 p-3 text-sm text-red-800 dark:border-red-400/40 dark:bg-red-950/40 dark:text-red-300"
        >
          {problem}
        </p>
      )}
      {children}
    </GateCard>
  );
}
