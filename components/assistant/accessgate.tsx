import { ArrowUpRight, Check, Lock } from "lucide-react";

import Link from "next/link";

import SignInButton from "@/components/assistant/sign-in-button";

const AccessGate = ({ signInUrl }: { signInUrl: string }) => {
  const features = [
    "Live tool steps grounded in JNTUH Connect results & notifications",
    "Multi-student SGPA & CGPA comparisons (up to 5 roll numbers)",
    "Chat to explore your syllabus and academic calendar in detail",
  ];
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border/30 pb-4 font-mono text-xs font-semibold uppercase tracking-[0.075em] text-muted-foreground">
        <span className="flex items-center gap-2">
          <Lock
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-highlight-ink"
          />
          JNTUH Assistant · Access Gate
        </span>
        <span className="hidden sm:inline">Google OAuth</span>
      </header>

      <div>
        <h1
          id="assistant-title"
          className="max-w-[20rem] text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-[28px]"
        >
          Sign in with Google to use JNTUH Assistant
        </h1>
        <p className="mt-2.5 text-sm leading-[22px] text-muted-foreground">
          You must be at least 18 to use the Assistant. We use your Google
          account to sign you in, manage access and apply usage limits.
          We store chats and send your questions, conversation context and
          relevant academic records to OpenAI. Use only records you have
          permission to access.
        </p>
      </div>

      <div className="border border-border/30 bg-background p-3 sm:p-4">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.075em] text-muted-foreground">
          Included with access
        </h2>
        <ul className="mt-1.5 space-y-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-green-800 dark:text-green-400"
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <SignInButton signInUrl={signInUrl} />
        <p className="mt-2 text-center text-muted-foreground">
          By continuing, you confirm you are 18 or older and agree to our{" "}
          <Link href="/terms" className="underline underline-offset-2">
            Terms of Service
          </Link>{" "}
          and acknowledge our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/30 pt-4 text-muted-foreground">
        Just checking a roll number?
        <Link
          href="/academicresult"
          className="inline-flex items-center gap-1 font-bold text-highlight-ink hover:underline"
        >
          Open public result lookup
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </footer>
    </>
  );
};
export default AccessGate;
