"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  type AssistantMessage,
  AssistantError,
  type Feedback,
  type Message,
  sendFeedback,
  streamChat,
} from "@/lib/assistant-chat";

const STORAGE_PREFIX = "jntuh-assistant-chat:";
const NETWORK_ERROR = "Couldn't reach JNTUH Assistant. Check your connection and try again.";
const CUT_OFF = "The answer was cut off. Please try again.";

type Saved = { chatId: string | null; messages: Message[] };

function load(key: string): Saved {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "null") as Saved | null;
    if (!saved || !Array.isArray(saved.messages)) return { chatId: null, messages: [] };
    // A refresh during an answer ends that answer.
    const messages = saved.messages.map((m) =>
      m.role === "assistant" && m.status === "streaming" ? { ...m, status: "stopped" as const } : m,
    );
    return { chatId: saved.chatId ?? null, messages };
  } catch {
    return { chatId: null, messages: [] };
  }
}

/** Forget every saved chat in this tab, e.g. when signing out. */
export function clearSavedChats() {
  Object.keys(sessionStorage)
    .filter((key) => key.startsWith(STORAGE_PREFIX))
    .forEach((key) => sessionStorage.removeItem(key));
}

/**
 * The current chat. The server keeps the conversation; this tab keeps a copy
 * in sessionStorage so a refresh doesn't lose it. "New chat" starts over.
 */
export function useAssistantChat(
  email: string,
  onSignedOut: () => void,
  onUnavailable?: () => void,
) {
  const storageKey = STORAGE_PREFIX + email;
  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loaded, setLoaded] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const streaming = messages.some((m) => m.role === "assistant" && m.status === "streaming");

  useEffect(() => {
    const saved = load(storageKey);
    setChatId(saved.chatId);
    setMessages(saved.messages);
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    if (messages.length === 0) sessionStorage.removeItem(storageKey);
    else sessionStorage.setItem(storageKey, JSON.stringify({ chatId, messages }));
  }, [loaded, storageKey, chatId, messages]);

  // Stop the answer if the page closes.
  useEffect(() => () => controller.current?.abort(), []);

  const update = useCallback((id: string, change: (m: AssistantMessage) => AssistantMessage) => {
    setMessages((all) =>
      all.map((m) => (m.id === id && m.role === "assistant" ? change(m) : m)),
    );
  }, []);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || streaming) return;

      const answerId = crypto.randomUUID();
      const startedAt = Date.now();
      setMessages((all) => [
        ...all,
        { id: crypto.randomUUID(), role: "user", content: question },
        { id: answerId, role: "assistant", content: "", status: "streaming", steps: [], startedAt },
      ]);
      const finish = (change: Partial<AssistantMessage>) =>
        update(answerId, (m) => ({ ...m, durationMs: Date.now() - startedAt, ...change }));

      const abort = new AbortController();
      controller.current = abort;
      let ended = false;
      try {
        for await (const event of streamChat(question, chatId, abort.signal)) {
          switch (event.type) {
            case "chat":
              setChatId(event.chat_id);
              update(answerId, (m) => ({ ...m, messageId: event.message_id }));
              break;
            case "step":
              update(answerId, (m) => {
                const steps = m.steps.some((s) => s.id === event.id)
                  ? m.steps.map((s) => (s.id === event.id ? { ...s, ...event } : s))
                  : [...m.steps, { id: event.id, text: event.text, status: event.status }];
                return { ...m, steps };
              });
              break;
            case "token":
              update(answerId, (m) => ({ ...m, content: m.content + event.text }));
              break;
            case "done":
              ended = true;
              finish({ status: "complete", content: event.answer });
              break;
            case "error":
              ended = true;
              finish({ status: "failed", error: event.text });
              break;
          }
        }
        if (!ended) finish({ status: "failed", error: CUT_OFF });
      } catch (error) {
        if (abort.signal.aborted) {
          finish({ status: "stopped" });
        } else if (error instanceof AssistantError) {
          finish({ status: "failed", error: error.message });
          if (error.status === 401) onSignedOut();
          // The assistant was switched off on the server.
          if (error.status === 503) onUnavailable?.();
          // The server no longer knows this chat, so the next question starts a new one.
          if (error.status === 404) setChatId(null);
        } else {
          finish({ status: "failed", error: NETWORK_ERROR });
        }
      } finally {
        if (controller.current === abort) controller.current = null;
      }
    },
    [chatId, streaming, update, onSignedOut],
  );

  const stop = useCallback(() => controller.current?.abort(), []);

  const newChat = useCallback(() => {
    controller.current?.abort();
    setChatId(null);
    setMessages([]);
  }, []);

  const giveFeedback = useCallback(
    async (id: string, feedback: Feedback, reason?: string) => {
      const message = messages.find((m) => m.id === id);
      if (message?.role !== "assistant" || !message.messageId) return;
      const before = message.feedback;
      update(id, (m) => ({ ...m, feedback }));
      try {
        await sendFeedback(message.messageId, feedback, reason);
      } catch (error) {
        update(id, (m) => ({ ...m, feedback: before }));
        if (error instanceof AssistantError && error.status === 401) onSignedOut();
        throw error;
      }
    },
    [messages, update, onSignedOut],
  );

  return { messages, streaming, loaded, send, stop, newChat, giveFeedback };
}
