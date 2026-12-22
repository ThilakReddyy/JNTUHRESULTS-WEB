import type { Element } from "hast";
import { useMemo } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import Chart from "@/components/assistant/chart";

// Raw HTML in answers is not rendered, and unsafe link schemes are removed.
const components: Components = {
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-highlight-ink underline underline-offset-2"
    >
      {children}
    </a>
  ),
  p: ({ children }) => <p className="my-2 first:mt-0 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="my-2 list-decimal space-y-1 pl-5">{children}</ol>,
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto">
      <table className="w-full border-collapse border border-border text-left text-sm">
        {children}
      </table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-border bg-muted px-3 py-2 font-semibold">{children}</th>
  ),
  td: ({ children }) => <td className="border border-border px-3 py-2">{children}</td>,
  // Code blocks (and text charts the model draws) keep their spacing and scroll
  // sideways instead of wrapping. The code inside drops the inline-code look.
  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto whitespace-pre bg-muted p-3 font-mono text-xs leading-5 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[inherit]">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]">{children}</code>
  ),
};

/** The text of a ```chart block, or null for any other code block. */
function chartSource(pre: Element | undefined): string | null {
  const code = pre?.children[0];
  if (code?.type !== "element" || code.tagName !== "code") return null;
  const classes = code.properties?.className;
  if (!Array.isArray(classes) || !classes.includes("language-chart")) return null;
  return code.children.map((child) => (child.type === "text" ? child.value : "")).join("");
}

export default function Markdown({ text, streaming = false }: { text: string; streaming?: boolean }) {
  // Memoised so code blocks aren't rebuilt for every streamed word.
  const withCharts = useMemo<Components>(
    () => ({
      ...components,
      pre: (props) => {
        const source = chartSource(props.node);
        if (source !== null) return <Chart source={source} streaming={streaming} />;
        const Pre = components.pre as NonNullable<Components["pre"]>;
        return <Pre {...props} />;
      },
    }),
    [streaming],
  );
  return (
    // skipHtml drops HTML tags such as <details> that the model may write,
    // and keeps the text between them. HTML is never rendered.
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={withCharts}
      skipHtml
    >
      {text}
    </ReactMarkdown>
  );
}
