"use client";

import {
  ArrowUp,
  Check,
  Copy,
  Sparkles,
  Square,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import toast from "react-hot-toast";
import Markdown from "@/components/assistant/markdown";
import UnavailableNotice from "@/components/assistant/unavailable-notice";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAssistantChat } from "@/customhooks/assistant-chat";
import {
  type User,
  useAssistantSession,
} from "@/customhooks/assistant-session";
import {
  AssistantError,
  sendReport,
  type AssistantMessage,
  type Feedback,
  MAX_QUESTION_LENGTH,
  type Message,
  type Step,
} from "@/lib/assistant-chat";
import { setStartNewChat } from "@/lib/assistant-new-chat";
import { cn } from "@/lib/utils";

// A deliberately plain chat. Layout and styling are meant to be replaced.

export default function AssistantChat({
  user,
  available = true,
  onUnavailable,
}: {
  user: User;
  // False while the assistant is switched off on the server.
  available?: boolean;
  onUnavailable?: () => void;
}) {
  const { refresh } = useAssistantSession();
  const chat = useAssistantChat(user.email, refresh, onUnavailable);
  const [dislikeId, setDislikeId] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const visibleHeight = useVisibleHeight();

  // The navbar's New chat button (in place of the bell on this page).
  const hasMessages = chat.messages.length > 0;
  // A new chat: the greeting and the input box sit together in the middle of
  // the screen. After the first question the box moves to the bottom.
  const fresh = chat.loaded && !hasMessages;
  const { newChat } = chat;
  useEffect(() => {
    setStartNewChat(hasMessages ? newChat : null);
    return () => setStartNewChat(null);
  }, [hasMessages, newChat]);
  // When a question is sent, it scrolls up to the top of the screen and the
  // answer fills the space below it; the newest question and its answer fill
  // at least one screen so the question can reach the top. While the answer
  // streams, the chat follows it down. Scrolling up stops that; scrolling back
  // to the bottom starts it again. A reload opens at the bottom.
  const [screenHeight, setScreenHeight] = useState(0);
  const questions = chat.messages.filter((m) => m.role === "user").length;
  const shownQuestions = useRef(0);
  const content = useRef<HTMLDivElement>(null);
  // Whether the chat keeps itself scrolled to the bottom.
  const following = useRef(true);

  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    const observer = new ResizeObserver(() =>
      setScreenHeight(box.clientHeight),
    );
    observer.observe(box);
    // Only the student scrolls up: the chat's own scrolling and new text
    // never move it up. Near the bottom, following starts again.
    let lastTop = box.scrollTop;
    const onScroll = () => {
      const fromBottom = box.scrollHeight - box.scrollTop - box.clientHeight;
      if (box.scrollTop < lastTop - 2) following.current = false;
      if (fromBottom < 48) following.current = true;
      lastTop = box.scrollTop;
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      box.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Follow the answer as it grows (also tables, charts and the restored chat).
  useEffect(() => {
    const box = scroller.current;
    const list = content.current;
    if (!box || !list) return;
    const observer = new ResizeObserver(() => {
      if (following.current) box.scrollTop = box.scrollHeight;
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [fresh]);

  useEffect(() => {
    const box = scroller.current;
    const firstShow = shownQuestions.current === 0;
    if (!box || questions <= shownQuestions.current) {
      shownQuestions.current = questions;
      return;
    }
    shownQuestions.current = questions;
    following.current = true;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A chat restored after a reload jumps straight to the bottom.
    box.scrollTo({
      top: box.scrollHeight,
      behavior: firstShow || calm ? "auto" : "smooth",
    });
  }, [questions, screenHeight]);

  const lastQuestion = chat.messages.findLastIndex((m) => m.role === "user");
  const earlier =
    lastQuestion < 0 ? chat.messages : chat.messages.slice(0, lastQuestion);
  const latest = lastQuestion < 0 ? [] : chat.messages.slice(lastQuestion);
  // On phones the box stays at the bottom, within reach of the thumb; only
  // the greeting sits in the middle.
  const phone = usePhone();
  const centreComposer = fresh && !phone;

  const composer = (
    <Composer
      disabled={!available}
      streaming={chat.streaming}
      onSend={chat.send}
      onStop={chat.stop}
      // No disclaimer on a new chat: only the greeting and the box.
      showDisclaimer={!fresh}
    />
  );

  async function rate(id: string, feedback: Feedback, reason?: string) {
    try {
      await chat.giveFeedback(id, feedback, reason);
      toast.success("Thanks for the feedback");
    } catch {
      toast.error("Couldn't send feedback. Please try again.");
    }
  }

  function renderMessage(message: Message) {
    return message.role === "user" ? (
      <p
        key={message.id}
        className="max-w-[85%] self-end whitespace-pre-wrap bg-secondary px-4 py-2.5 text-secondary-foreground "
      >
        {message.content}
      </p>
    ) : (
      <Answer
        key={message.id}
        message={message}
        onLike={() => rate(message.id, "like")}
        onDislike={() => setDislikeId(message.id)}
      />
    );
  }

  return (
    <div
      className="flex h-[calc(100dvh-4rem)] flex-col bg-background"
      // Fit the chat above the on-screen keyboard (4rem = the navbar).
      style={
        visibleHeight
          ? { height: `calc(${visibleHeight}px - 4rem)` }
          : undefined
      }
    >
      <div
        ref={scroller}
        className={cn(
          "relative flex-1 overflow-y-auto px-4 py-6 sm:px-6",
          // Slightly above the middle, where the eye lands first.
          fresh && "flex flex-col justify-center pb-[12vh]",
        )}
      >
        {fresh ? (
          <div className="flex flex-col gap-6">
            {!available && (
              <div className="mx-auto w-full max-w-4xl">
                <UnavailableNotice />
              </div>
            )}
            <Greeting name={user.name} />
            {centreComposer && composer}
          </div>
        ) : (
          <div
            ref={content}
            className="mx-auto flex  flex-col gap-4 max-w-4xl mb-32"
          >
            {!available && <UnavailableNotice />}
            {earlier.map(renderMessage)}
            {latest.length > 0 && (
              <div
                className="flex flex-col gap-4"
                // 11rem = this box's top and bottom padding (py-6) plus the
                // list's bottom margin (mb-32). Change it if those change.
                style={{ minHeight: `calc(${screenHeight}px - 11rem)` }}
              >
                {latest.map(renderMessage)}
              </div>
            )}
          </div>
        )}
      </div>

      {chat.loaded && !centreComposer && composer}

      <DislikeDialog
        open={dislikeId !== null}
        onClose={() => setDislikeId(null)}
        onSubmit={(reason) => {
          if (dislikeId) rate(dislikeId, "dislike", reason);
          setDislikeId(null);
        }}
      />
    </div>
  );
}

// True on phone-width screens (below Tailwind's sm breakpoint).
function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return phone;
}

// The height of the part of the screen the student can see. It shrinks when
// the phone's keyboard opens, which 100dvh does not do on iPhones.
function useVisibleHeight() {
  const [height, setHeight] = useState<number | null>(null);
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const update = () => {
      setHeight(view.height);
      // Undo the browser sliding the page up to show the input box.
      if (window.scrollY > 0) window.scrollTo(0, 0);
    };
    update();
    view.addEventListener("resize", update);
    return () => view.removeEventListener("resize", update);
  }, []);
  return height;
}

function greeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// Shown only after the chat has loaded in the browser, so the local time is
// safe to use (no server render to disagree with).
function Greeting({ name }: { name: string }) {
  const firstName = name.split(" ")[0] || name;
  return (
    <h2 className="flex items-center justify-center gap-3 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
      <Sparkles
        aria-hidden="true"
        className="h-7 w-7 shrink-0 text-highlight sm:h-8 sm:w-8"
      />
      <span>
        {greeting(new Date().getHours())}, {firstName}
      </span>
    </h2>
  );
}

function seconds(ms?: number) {
  return ms === undefined ? "" : `${(ms / 1000).toFixed(1)}s`;
}

function Answer({
  message,
  onLike,
  onDislike,
}: {
  message: AssistantMessage;
  onLike: () => void;
  onDislike: () => void;
}) {
  const streaming = message.status === "streaming";
  const canRate = message.status === "complete" && message.messageId;
  const canReport = !streaming && message.content && message.messageId;
  return (
    <article className=" p-4 max-w-4xl" aria-busy={streaming}>
      {message.content ? (
        <div className="text-sm leading-6">
          <Markdown text={message.content} streaming={streaming} />
        </div>
      ) : (
        streaming && <CurrentStep steps={message.steps} />
      )}

      {message.status === "stopped" && (
        <p className="mt-2 text-xs text-muted-foreground">
          You stopped this answer.
        </p>
      )}
      {message.error && (
        <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">
          {message.error}
        </p>
      )}

      {(canRate || canReport) && (
        <footer className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          {canRate && <>
          <button
            type="button"
            onClick={onLike}
            aria-pressed={message.feedback === "like"}
            aria-label="Helpful"
            className="inline-flex items-center gap-1  px-2 py-1 aria-pressed:bg-muted aria-pressed:font-semibold"
          >
            <ThumbsUp aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDislike}
            aria-pressed={message.feedback === "dislike"}
            aria-label="Not helpful"
            className="inline-flex items-center gap-1  px-2 py-1 aria-pressed:bg-muted aria-pressed:font-semibold"
          >
            <ThumbsDown aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
          </>}
          <CopyButton text={message.content} />
          {canReport && <ReportButton messageId={canReport} />}
        </footer>
      )}
    </article>
  );
}

const COPIED_MS = 3000;

/** Copies the answer; the icon turns into a tick for a few seconds. */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      toast.error("Couldn't copy. Please try again.", {
        position: "top-right",
      });
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  }

  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy answer"}
      className="inline-flex items-center gap-1  px-2 py-1"
    >
      <Icon
        key={copied ? "copied" : "copy"}
        aria-hidden="true"
        className="h-3.5 w-3.5 motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:fade-in motion-safe:duration-200"
      />
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}

/** Where "Thinking…" was: what the assistant is doing right now. */
function CurrentStep({ steps }: { steps: Step[] }) {
  // "roll-numbers" only says which roll numbers were found in the question;
  // every other step is a tool call.
  const toolCalls = steps.filter((s) => s.id !== "roll-numbers");
  const running = toolCalls.findLast((s) => s.status === "running");
  const text = running
    ? running.text
    : toolCalls.length > 0
      ? "Preparing your answer"
      : "Thinking";
  return (
    <p
      role="status"
      aria-live="polite"
      className="text-sm text-muted-foreground motion-safe:animate-pulse"
    >
      {text}…
    </p>
  );
}

const PLACEHOLDER = "Ask about your results…";

function Composer({
  disabled,
  streaming,
  onSend,
  onStop,
  showDisclaimer = true,
}: {
  disabled: boolean;
  streaming: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
  showDisclaimer?: boolean;
}) {
  const [text, setText] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (disabled || streaming || !text.trim()) return;
    onSend(text);
    setText("");
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends; Shift+Enter adds a new line.
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  }

  // Grow with the text, up to about six lines. An empty box stays one line
  // high.
  useEffect(() => {
    const box = input.current;
    if (!box) return;
    box.style.height = "auto";
    if (text) box.style.height = `${Math.min(box.scrollHeight, 160)}px`;
  }, [text]);

  const nearLimit = text.length > MAX_QUESTION_LENGTH - 200;
  // On phones the keyboard leaves little room, so the disclaimer hides while
  // the student types.
  const phone = usePhone();
  const [typing, setTyping] = useState(false);
  const disclaimer = showDisclaimer && !(phone && typing);
  return (
    <form onSubmit={submit} className=" px-4 mb-3 sm:px-6">
      <div className="mx-auto flex max-w-4xl items-end gap-2 border ">
        <label htmlFor="assistant-input" className="sr-only">
          Message JNTUH Assistant
        </label>
        <textarea
          id="assistant-input"
          ref={input}
          rows={1}
          value={text}
          maxLength={MAX_QUESTION_LENGTH}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setTyping(true)}
          onBlur={() => setTyping(false)}
          disabled={disabled}
          placeholder={
            disabled
              ? "JNTUH Assistant is not available right now"
              : PLACEHOLDER
          }
          className="min-h-[44px]  flex-1 resize-none border-none border-border bg-transparent px-3 py-2.5 text-base outline-none focus:border-foreground sm:text-sm"
        />
        {streaming ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Stop"
            className="inline-flex min-h-[44px] items-center gap-1.5 border-none border-foreground px-4 text-sm font-semibold"
          >
            <Square aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={disabled || !text.trim()}
            aria-label="Send"
            className="inline-flex min-h-[44px] items-center gap-1.5 bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            <ArrowUp
              aria-hidden="true"
              className="h-5 w-5"
              strokeWidth={2.25}
            />
          </button>
        )}
      </div>
      {(disclaimer || nearLimit) && (
        <p className="mx-auto mt-2 flex   max-w-3xl justify-center gap-2 text-xs text-muted-foreground">
          {disclaimer && (
            <span>
              AI can make mistakes. Check important results on the official
              JNTUH website.
            </span>
          )}
          {nearLimit && (
            <span>
              {text.length}/{MAX_QUESTION_LENGTH}
            </span>
          )}
        </p>
      )}
    </form>
  );
}

function DislikeDialog({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  useEffect(() => {
    if (open) setReason("");
  }, [open]);
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>What didn&apos;t work out?</DialogTitle>
        </DialogHeader>
        <label htmlFor="dislike-reason" className="text-sm font-medium">
          Details (optional)
        </label>
        <textarea
          id="dislike-reason"
          value={reason}
          maxLength={1000}
          rows={4}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Tell us what was wrong or missing…"
          className="w-full resize-y border border-border bg-background p-2 text-sm"
        />
        <DialogFooter className="gap-2">
          <button
            type="button"
            onClick={onClose}
            className="border border-border px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSubmit(reason)}
            className="bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Submit
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ReportButton({ messageId }: { messageId: string }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const { refresh } = useAssistantSession();

  async function submit() {
    if (!category || pending || sent) return;
    setPending(true);
    try {
      await sendReport(messageId, category, details);
      setSent(true);
      setOpen(false);
      setDetails("");
      toast.success("Report sent for review.");
    } catch (error) {
      if (error instanceof AssistantError && error.status === 401) await refresh();
      toast.error("Report not sent. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button className="px-2 py-2 underline" type="button" disabled={sent} onClick={() => setOpen(true)}>
        {sent ? "Reported" : "Report"}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Report answer</DialogTitle></DialogHeader>
          <p>Our team will review this answer. Leave out personal details.</p>
          <label htmlFor="report-kind">Reason</label>
          <select id="report-kind" className="border bg-background p-2" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Choose a reason</option>
            <option value="incorrect">Incorrect academic information</option>
            <option value="offensive">Offensive content</option>
            <option value="privacy">Privacy violation</option>
            <option value="harmful">Harmful or misleading</option>
            <option value="other">Other</option>
          </select>
          <label htmlFor="report-notes">Details (optional)</label>
          <textarea id="report-notes" className="border bg-background p-2" maxLength={1000} rows={3}
            value={details} onChange={(e) => setDetails(e.target.value)} />
          <DialogFooter>
            <button type="button" className="border px-4 py-2" onClick={() => setOpen(false)}>Cancel</button>
            <button type="button" className="bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
              disabled={!category || pending} onClick={submit}>{pending ? "Sending…" : "Send report"}</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
