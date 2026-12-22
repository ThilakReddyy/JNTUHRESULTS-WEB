"use client";

import { FaGoogle } from "react-icons/fa";
import { useAssistantSession } from "@/customhooks/assistant-session";

const BUTTON =
  "flex min-h-[52px] w-full items-center justify-center gap-2 px-4 py-3 font-bold transition-colors";

export default function SignInButton({ signInUrl }: { signInUrl: string }) {
  const { session } = useAssistantSession();

  if (session.status === "offline") {
    return (
      <>
        <button
          type="button"
          disabled
          aria-describedby="assistant-offline"
          className={`${BUTTON} cursor-not-allowed bg-muted text-muted-foreground`}
        >
          <FaGoogle aria-hidden="true" className="h-4 w-4" />
          Continue with Google
        </button>
        <p
          id="assistant-offline"
          role="status"
          className="mt-2 text-center text-sm text-amber-800 dark:text-amber-300"
        >
          JNTUH Assistant is offline right now. Sign-in will turn back on
          automatically when it&apos;s available.
        </p>
      </>
    );
  }

  return (
    <a
      href={signInUrl}
      className={`${BUTTON} bg-primary text-card hover:bg-primary/90 focus-visible:outline-offset-4`}
    >
      <FaGoogle aria-hidden="true" className="h-4 w-4" />
      Continue with Google
    </a>
  );
}
