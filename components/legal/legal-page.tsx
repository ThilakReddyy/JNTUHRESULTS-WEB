import Link from "next/link";
import type { ReactNode } from "react";

export const supportEmail = "thilakreddypothuganti@gmail.com";

export function Contact() {
  return <a href={`mailto:${supportEmail}`}>{supportEmail}</a>;
}

type LegalPageProps = {
  title: string;
  summary: ReactNode;
  sections: { id: string; heading: string; content: ReactNode }[];
};

export default function LegalPage({ title, summary, sections }: LegalPageProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 text-[15px] leading-7 [overflow-wrap:anywhere] sm:px-8 sm:py-14 [&_a]:font-medium [&_a]:text-highlight-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:decoration-2">
      <header className="border-b border-border/40 pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          JNTUH Connect
        </p>
        <h1 className="mb-3 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mb-5 text-sm text-muted-foreground">
          Last updated <time dateTime="2027-01-01">1 January 2027</time> · Effective on publication
        </p>
        <p>{summary}</p>
      </header>
      <nav aria-label="On this page" className="my-6 border border-border/40 bg-card p-4 sm:p-6">
        <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          On this page
        </h2>
        <ol className="grid list-decimal gap-x-8 gap-y-2 pl-5 text-sm marker:text-muted-foreground sm:grid-cols-2">
          {sections.map(({ id, heading }) => (
            <li key={id}><a href={`#${id}`}>{heading}</a></li>
          ))}
        </ol>
      </nav>
      {sections.map(({ id, heading, content }, index) => (
        <section key={id} id={id} className="scroll-mt-20 space-y-3 py-4">
          <h2 className="text-xl font-bold tracking-tight">
            {index + 1}. {heading}
          </h2>
          {content}
        </section>
      ))}
      <footer className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-border/40 pt-5 text-sm">
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/terms">Terms of Service</Link>
        <Link href="/assistant">JNTUH Assistant</Link>
      </footer>
    </article>
  );
}
