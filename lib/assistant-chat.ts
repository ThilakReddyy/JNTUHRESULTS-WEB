// Talks to the JNTUH Assistant API. The session cookie is sent with every request.

export const assistantUrl = process.env.NEXT_PUBLIC_ASSISTANT_URL?.replace(/\/+$/, "");

export const MAX_QUESTION_LENGTH = 10000;

export type StepStatus = "running" | "done" | "failed";
export type Step = { id: string; text: string; status: StepStatus };
export type Feedback = "like" | "dislike";

export type UserMessage = { id: string; role: "user"; content: string };
export type AssistantMessage = {
  id: string;
  role: "assistant";
  content: string;
  status: "streaming" | "complete" | "stopped" | "failed";
  steps: Step[];
  // The server's ID for this answer, used to send feedback.
  messageId?: string;
  error?: string;
  feedback?: Feedback;
  startedAt: number;
  durationMs?: number;
};
export type Message = UserMessage | AssistantMessage;

export type StreamEvent =
  | { type: "chat"; chat_id: string; message_id: string }
  | { type: "step"; id: string; text: string; status: StepStatus }
  | { type: "token"; text: string }
  | { type: "done"; answer: string }
  | { type: "error"; text: string };

/** An HTTP error from the API, with the message students should see. */
export class AssistantError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const STATUS_TEXT: Record<number, string> = {
  401: "Your sign-in has expired. Please sign in again.",
  404: "This chat has ended. Start a new chat to continue.",
  422: "That message couldn't be sent. Please shorten it and try again.",
  503: "JNTUH Assistant is not available right now. Please try again later.",
};

async function errorFrom(response: Response): Promise<AssistantError> {
  let detail: unknown;
  try {
    detail = (await response.json())?.detail;
  } catch {
    // Not JSON, e.g. a proxy error page.
  }
  const text =
    STATUS_TEXT[response.status] ??
    (typeof detail === "string" ? detail : "Sorry, something went wrong. Please try again.");
  return new AssistantError(response.status, text);
}

/**
 * Whether the assistant is taking questions right now. It is switched off on
 * the server when needed. Returns null when the server can't be reached, so a
 * network blip doesn't show the "unavailable" notice.
 */
export async function fetchAvailability(): Promise<boolean | null> {
  try {
    const response = await fetch(`${assistantUrl}/status`, { cache: "no-store" });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    const available = (body as { available?: unknown } | null)?.available;
    return typeof available === "boolean" ? available : null;
  } catch {
    return null;
  }
}

/** Read server-sent events: blocks of "event:" and "data:" lines split by a blank line. */
async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<StreamEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
      let end: number;
      while ((end = buffer.indexOf("\n\n")) !== -1) {
        const block = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        const data = block
          .split("\n")
          .filter((line) => line.startsWith("data:"))
          .map((line) => line.slice(5).trimStart())
          .join("\n");
        if (data) yield JSON.parse(data) as StreamEvent;
      }
    }
  } finally {
    reader.releaseLock();
  }
}

/** Ask a question. Pass no chatId to start a new chat. Abort the signal to stop. */
export async function* streamChat(
  message: string,
  chatId: string | null,
  signal: AbortSignal,
): AsyncGenerator<StreamEvent> {
  const response = await fetch(`${assistantUrl}/chat/stream`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(chatId ? { message, chat_id: chatId } : { message }),
    signal,
  });
  if (!response.ok || !response.body) throw await errorFrom(response);
  yield* readEvents(response.body);
}

export async function sendFeedback(
  messageId: string,
  feedback: Feedback,
  reason?: string,
): Promise<void> {
  const response = await fetch(
    `${assistantUrl}/chat/messages/${encodeURIComponent(messageId)}/feedback`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedback, reason: reason?.trim() || null }),
    },
  );
  if (!response.ok) throw await errorFrom(response);
}

export async function sendReport(messageId: string, category: string, details: string) {
  const response = await fetch(
    `${assistantUrl}/chat/messages/${encodeURIComponent(messageId)}/report`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, details: details.trim() || null }),
    },
  );
  if (!response.ok) throw await errorFrom(response);
}
