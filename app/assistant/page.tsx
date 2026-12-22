import { ArrowUpRight, Check, Lock } from "lucide-react";
import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import LegalLinks from "@/components/footer/legal-links";

const features = [
  "Live tool steps grounded in JNTUH Connect results & notifications",
  "Multi-student SGPA & CGPA comparisons (up to 5 roll numbers)",
  "Marks-not-updated diagnostics & grace marks eligibility checks",
];

function ComingSoon() {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        aria-hidden="true"
        className="relative grid h-36 w-full place-items-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:14px_14px] opacity-25 [mask-image:radial-gradient(ellipse,black,transparent_72%)]" />
        <svg viewBox="0 0 144 96" className="relative w-40 sm:w-48" fill="currentColor">
          <path d="M46 25h12v-6h28v6h12v6h6v12h6v18h-6v8h-8v6H62l-12 10V75h-6v-6h-6v-8h-6V43h6V31h8z" />
          <path className="text-card" d="M50 37h42v5h5v17h-5v5H50v-5h-5V42h5z" />
          <path d="M56 46h6v9h-6zm24 0h6v9h-6z" />
          <path className="text-highlight-ink" d="M69 19v-7h-3V3h12v9h-3v7zM22 14l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm99 40 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
          <g className="text-highlight-ink motion-safe:animate-pulse">
            <path d="M116 13h4v5h5v4h-5v5h-4v-5h-5v-4h5zM20 64h4v4h4v4h-4v4h-4v-4h-4v-4h4z" />
          </g>
        </svg>
      </div>
      <h1
        id="assistant-title"
        className="mt-3 text-[clamp(1.625rem,7.5vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.045em]"
      >
        JNTUH Assistant{" "}
        <span className="block text-highlight-ink">is coming soon.</span>
      </h1>
      <p className="mt-4 max-w-[22rem] text-sm leading-relaxed text-muted-foreground">
        Soon you’ll be able to ask anything about JNTUH and get clear answers
        from an AI assistant natively built for JNTUH students.
      </p>
      <Link
        href="/academicresult"
        className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-offset-4"
      >
        Open public result lookup
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </Link>
      <div className="mt-5">
        <LegalLinks />
      </div>
    </div>
  );
}

export default function Assistant() {
  const signInUrl = process.env.NEXT_PUBLIC_ASSISTANT_GOOGLE_AUTH_URL;
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center bg-background px-4 py-6 sm:py-10">
      <section
        aria-labelledby="assistant-title"
        className="flex w-full max-w-[514px] flex-col gap-5 border border-foreground dark:border-border bg-card p-5 text-[13px] font-medium leading-[1.2rem] antialiased text-card-foreground sm:gap-6 sm:p-8"
      >
        {signInUrl ? <AccessGate signInUrl={signInUrl} /> : <ComingSoon />}
      </section>
    </div>
  );
}

function AccessGate({ signInUrl }: { signInUrl: string }) {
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
        <a
          href={signInUrl}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 bg-primary px-4 py-3 font-bold text-card transition-colors hover:bg-primary/90 focus-visible:outline-offset-4"
        >
          <FaGoogle aria-hidden="true" className="h-4 w-4" />
          Continue with Google
        </a>
        <p className="mt-2 text-center text-muted-foreground">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="underline underline-offset-2">
            Terms of Service
          </Link>{" "}
          and acknowledge our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </Link>.
        </p>
        <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
          AI can make mistakes. Check important results on the{" "}
          <a href="https://jntuh.ac.in/" className="underline underline-offset-2">
            official JNTUH website
          </a>. Not affiliated with JNTUH.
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
}
