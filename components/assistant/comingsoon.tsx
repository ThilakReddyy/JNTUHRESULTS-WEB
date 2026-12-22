import Link from "next/link";
import LegalLinks from "../footer/legal-links";
import { ArrowUpRight } from "lucide-react";
const ComingSoon = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        aria-hidden="true"
        className="relative grid h-36 w-full place-items-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:14px_14px] opacity-25 [mask-image:radial-gradient(ellipse,black,transparent_72%)]" />
        <svg
          viewBox="0 0 144 96"
          className="relative w-40 sm:w-48"
          fill="currentColor"
        >
          <path d="M46 25h12v-6h28v6h12v6h6v12h6v18h-6v8h-8v6H62l-12 10V75h-6v-6h-6v-8h-6V43h6V31h8z" />
          <path
            className="text-card"
            d="M50 37h42v5h5v17h-5v5H50v-5h-5V42h5z"
          />
          <path d="M56 46h6v9h-6zm24 0h6v9h-6z" />
          <path
            className="text-highlight-ink"
            d="M69 19v-7h-3V3h12v9h-3v7zM22 14l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm99 40 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"
          />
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
};
export default ComingSoon;
