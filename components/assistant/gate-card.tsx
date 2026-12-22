import type { ReactNode } from "react";

/** The centered card used by the sign-in and coming-soon screens. */
export default function GateCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center bg-background px-4 py-6 sm:py-10">
      <section
        aria-labelledby="assistant-title"
        className="flex w-full max-w-[514px] flex-col gap-5 border border-foreground dark:border-border bg-card p-5 text-[13px] font-medium leading-[1.2rem] antialiased text-card-foreground sm:gap-6 sm:p-8"
      >
        {children}
      </section>
    </div>
  );
}
