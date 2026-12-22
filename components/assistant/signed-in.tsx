"use client";

import { ArrowUpRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import LegalLinks from "@/components/footer/legal-links";
import { clearSavedChats } from "@/customhooks/assistant-chat";
import {
  type User,
  useAssistantSession,
} from "@/customhooks/assistant-session";

// Shown after sign-in while the assistant is in early access.
export default function SignedIn({ user }: { user: User }) {
  const { signOut } = useAssistantSession();
  const firstName = user.name.split(" ")[0] || user.name;

  async function handleSignOut() {
    clearSavedChats();
    await signOut();
  }

  return (
    <div className="flex flex-col items-center text-center">
      <CheckCircle
        aria-hidden="true"
        className="h-12 w-12 text-green-800 dark:text-green-400"
      />
      <h1
        id="assistant-title"
        className="mt-4 text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-[28px]"
      >
        You&apos;re signed in, {firstName}!
      </h1>
      <p className="mt-3 max-w-[24rem] text-sm leading-[22px] text-muted-foreground">
        Thanks for signing up for early access to JNTUH Assistant. We&apos;ll
        let you know at{" "}
        <span className="font-semibold text-foreground [overflow-wrap:anywhere]">
          {user.email}
        </span>{" "}
        as soon as it&apos;s live.
      </p>
      <Link
        href="/academicresult"
        className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-offset-4"
      >
        Open public result lookup
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </Link>
      <button
        type="button"
        onClick={handleSignOut}
        className="mt-4 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground"
      >
        Sign out
      </button>
      <div className="mt-5">
        <LegalLinks />
      </div>
    </div>
  );
}
